import { test, expect } from "@playwright/experimental-ct-react";
import { CanvasEmptyStateHarness } from "./CanvasEmptyStateHarness";

test("renders the 3-step workflow diagram, action buttons, and photography tips", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="en" />);

  // Title and privacy badge
  await expect(component.getByText("Straighten slide photos and combine them into a PDF")).toBeVisible();
  await expect(component.getByText(/100% local processing/i)).toBeVisible();

  // 3-Step workflow
  const workflow = component.locator(".emptyWorkflow");
  await expect(workflow.getByText("1. Take a photo")).toBeVisible();
  await expect(workflow.getByText("Photograph slides or whiteboards from your seat. Try to include all four corners.")).toBeVisible();

  await expect(workflow.getByText("2. Check the corners")).toBeVisible();
  await expect(workflow.getByText("Select Auto straighten to detect the edges, then use the magnifier to fine-tune each corner.")).toBeVisible();

  await expect(workflow.getByText("3. Create a PDF")).toBeVisible();
  await expect(workflow.getByText("Check the page order, adjust the contrast if needed, and combine your photos into one PDF.")).toBeVisible();

  // Action buttons
  const uploadBtn = component.getByRole("button", { name: /Choose or drop photos/i });
  const sampleBtn = component.getByRole("button", { name: "Try a sample photo" });
  await expect(uploadBtn).toBeVisible();
  await expect(sampleBtn).toBeVisible();

  // Photography tips
  const tips = component.getByText("Tips for taking clear photos");
  await expect(tips).toBeVisible();
  await expect(component.getByText("Keep all 4 corners visible")).toBeHidden();
  await tips.click();
  await expect(component.getByText("Keep all 4 corners visible")).toBeVisible();
  await expect(component.getByText("Avoid glare and obstructions")).toBeVisible();
  await expect(component.getByText("Make the edges stand out")).toBeVisible();
});

test("clicking upload and try sample image buttons dispatches actions", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="en" />);

  const uploadBtn = component.getByRole("button", { name: /Choose or drop photos/i });
  const sampleBtn = component.getByRole("button", { name: "Try a sample photo" });

  await expect(component.getByTestId("upload-status")).toHaveText("not-uploaded");
  await uploadBtn.click();
  await expect(component.getByTestId("upload-status")).toHaveText("uploaded");

  await expect(component.getByTestId("sample-status")).toHaveText("not-sampled");
  await sampleBtn.click();
  await expect(component.getByTestId("sample-status")).toHaveText("sampled");
});

test("disables action buttons when busy is true", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="en" initialBusy={true} />);

  const uploadBtn = component.getByRole("button", { name: /Choose or drop photos/i });
  const sampleBtn = component.getByRole("button", { name: "Try a sample photo" });

  await expect(uploadBtn).toBeDisabled();
  await expect(sampleBtn).toBeDisabled();
});

test("renders localized copy correctly in Simplified Chinese", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="zh-CN" />);

  await expect(component.getByText("把拍歪的 PPT 照片拉正，合并成 PDF")).toBeVisible();
  await expect(component.getByText(/100% 本地处理/i)).toBeVisible();
  await expect(component.getByText("1. 拍摄照片")).toBeVisible();
  await expect(component.getByText("2. 校正四角")).toBeVisible();
  await expect(component.getByText("3. 生成 PDF")).toBeVisible();
  await expect(component.getByRole("button", { name: "尝试示例图片" })).toBeVisible();
  await expect(component.getByText("怎样拍更容易校正")).toBeVisible();
});

test("renders localized copy correctly in Japanese", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="ja" />);

  await expect(component.getByText("斜めに撮ったスライドを補正して PDF にまとめる")).toBeVisible();
  await expect(component.getByText("ブラウザー内で処理 · 写真の送信なし", { exact: true })).toBeVisible();
  await expect(component.getByText("1. 写真を撮る")).toBeVisible();
  await expect(component.getByText("2. 四隅を合わせる")).toBeVisible();
  await expect(component.getByText("3. PDF にまとめる")).toBeVisible();
  await expect(component.getByRole("button", { name: "サンプル画像を試す" })).toBeVisible();
  await expect(component.getByText("きれいに補正するための撮影のコツ")).toBeVisible();
});

test("hides 3-step workflow on mobile to save screen space", async ({ mount, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const component = await mount(<CanvasEmptyStateHarness initialLocale="zh-CN" isMobile={true} />);

  await expect(component.getByText("1. 拍摄照片")).toBeHidden();
  await expect(component.getByText("2. 校正四角")).toBeHidden();
  await expect(component.getByText("3. 生成 PDF")).toBeHidden();
  await expect(component.locator(".emptyWorkflow")).toBeHidden();
});

test("provides comfortable title-to-button spacing and vertically centered photography tips on mobile", async ({ mount, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const component = await mount(<CanvasEmptyStateHarness initialLocale="zh-CN" isMobile={true} />);

  const title = component.locator(".emptyTitle");
  const uploadBtn = component.locator(".emptyUploadBtn");
  const titleBox = await title.boundingBox();
  const uploadBox = await uploadBtn.boundingBox();
  expect(titleBox).not.toBeNull();
  expect(uploadBox).not.toBeNull();
  if (titleBox && uploadBox) {
    const spacing = uploadBox.y - (titleBox.y + titleBox.height);
    expect(spacing).toBeGreaterThanOrEqual(16);
    expect(spacing).toBeLessThanOrEqual(22);
  }

  const card = component.locator(".emptyTipsCard");
  const summary = component.locator(".emptyTipsTitleRow");
  const cardBox = await card.boundingBox();
  const summaryBox = await summary.boundingBox();
  expect(cardBox).not.toBeNull();
  expect(summaryBox).not.toBeNull();
  if (cardBox && summaryBox) {
    const topSpace = summaryBox.y - cardBox.y;
    const bottomSpace = (cardBox.y + cardBox.height) - (summaryBox.y + summaryBox.height);
    expect(Math.abs(topSpace - bottomSpace)).toBeLessThanOrEqual(1);
  }
});

