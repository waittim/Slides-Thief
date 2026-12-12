"""Regression coverage for repeated camera filenames and converted images."""

import json
import os
import shutil
import subprocess
from pathlib import Path

import pytest
from PIL import Image, UnidentifiedImageError

from slides_thief.cli import _match_manual_quads, build_parser, process
from slides_thief.contracts import ContractValidationError
from slides_thief.image_processing import readable_image


@pytest.fixture
def conversions(monkeypatch):
    """Stand in for macOS sips. Test inputs already contain JPEG data."""
    calls = []

    def run(command, **kwargs):
        assert command[0] == "sips" and command[-2] == "--out"
        calls.append(Path(command[-3]))
        shutil.copyfile(command[-3], command[-1])

    monkeypatch.setattr("slides_thief.image_processing.subprocess.run", run)
    return calls


def test_conversion_cache_isolates_directories_extensions_and_replaced_files(tmp_path, conversions):
    cache = tmp_path / "converted"
    cache.mkdir()
    legacy = cache / "IMG_001.jpg"
    legacy.write_bytes(b"unrelated old conversion")
    sources = [tmp_path / folder / f"IMG_001.{ext}" for folder, ext in [("a", "HEIC"), ("b", "HEIC"), ("a", "heif")]]
    for src in sources:
        src.parent.mkdir(exist_ok=True)
        Image.new("RGB", (160, 100), "red").save(src, format="JPEG")

    paths = [readable_image(src, cache) for src in sources]
    assert len(set(paths)) == 3
    assert legacy not in paths
    assert [readable_image(src, cache) for src in sources] == paths
    assert conversions == sources

    # Replace the bytes at the same path without changing size or mtime.
    src = sources[0]
    stat = src.stat()
    data = bytearray(src.read_bytes())
    data[13] ^= 1  # JFIF density units
    src.write_bytes(data)
    os.utime(src, ns=(stat.st_atime_ns, stat.st_mtime_ns))
    changed = readable_image(src, cache)
    assert changed not in paths
    assert changed.read_bytes() == data
    assert conversions == [*sources, src]


def test_failed_conversion_never_becomes_a_cache_hit(tmp_path, monkeypatch):
    cache = tmp_path / "converted"
    src = tmp_path / "photo.heic"
    src.write_bytes(b"test")

    def fail_after_write(command, **kwargs):
        Path(command[-1]).write_bytes(b"partial")
        raise subprocess.CalledProcessError(1, command)

    monkeypatch.setattr("slides_thief.image_processing.subprocess.run", fail_after_write)
    with pytest.raises(subprocess.CalledProcessError):
        readable_image(src, cache)
    assert not list(cache.iterdir())

    monkeypatch.setattr("slides_thief.image_processing.subprocess.run", lambda cmd, **kw: Path(cmd[-1]).write_bytes(b"x"))
    with pytest.raises(UnidentifiedImageError):
        readable_image(src, cache)
    assert not list(cache.iterdir())


def test_manual_names_prefer_exact_filenames_and_reject_collisions():
    heic, jpg, heif = [Path(f"IMG_001.{ext}") for ext in ("HEIC", "jpg", "heif")]
    quad = [[5, 5], [100, 5], [100, 70], [5, 70]]
    assert _match_manual_quads({"IMG_001": quad}, [heic]) == {heic.name: quad}
    assert _match_manual_quads({jpg.name: quad}, [heic]) == {heic.name: quad}
    assert _match_manual_quads({jpg.name: quad}, [heic, jpg]) == {jpg.name: quad}
    with pytest.raises(ContractValidationError, match="ambiguous"):
        _match_manual_quads({"IMG_001": quad}, [heic, jpg])
    with pytest.raises(ContractValidationError, match="ambiguous"):
        _match_manual_quads({jpg.name: quad}, [heic, heif])
    with pytest.raises(ContractValidationError, match="multiple"):
        _match_manual_quads({heic.name: quad, "IMG_001": quad}, [heic])
    with pytest.raises(ContractValidationError, match="does not match"):
        _match_manual_quads({"other": quad}, [heic])


def test_batch_preserves_distinct_quads_and_cleans_only_its_conversions(tmp_path, conversions):
    source = tmp_path / "input"
    source.mkdir()
    work = tmp_path / "work"
    cache = work / "converted"
    cache.mkdir(parents=True)
    other = cache / "unrelated.jpg"
    other.write_bytes(b"other batch")
    quads = {
        "IMG_001.HEIC": [[5, 5], [150, 5], [150, 90], [5, 90]],
        "IMG_001.jpg": [[10, 10], [140, 10], [140, 80], [10, 80]],
    }
    for name in quads:
        Image.new("RGB", (160, 100), "white").save(source / name, format="JPEG")
    manual = tmp_path / "manual.json"
    manual.write_text(json.dumps(quads), encoding="utf-8")
    args = build_parser().parse_args([
        str(source), "--work-dir", str(work), "--output-dir", str(tmp_path / "output"),
        "--manual", str(manual), "--width", "320", "--clean-converted",
    ])
    result = process(args)
    assert {Path(slide["source"]).name: slide["quad"] for slide in result["slides"]} == quads
    assert conversions == [source / "IMG_001.HEIC"]
    assert list(cache.iterdir()) == [other]
    assert {src.name for src in source.iterdir()} == set(quads)
