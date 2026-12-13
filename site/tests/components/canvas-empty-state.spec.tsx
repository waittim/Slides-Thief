import { test, expect } from "@playwright/experimental-ct-react";
import { CanvasEmptyStateHarness } from "./CanvasEmptyStateHarness";

test("renders the 3-step workflow diagram, action buttons, and photography tips", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="en" />);

  // Title and privacy badge
  await expect(component.getByText("Straighten slide photos and combine them into a PDF")).toBeVisible();
  await expect(component.getByText(/100% local processing/i)).toBeVisible();

  // 3-Step workflow
  const workflow = component.locator(".emptyWorkflow");
  await expect(workflow.getByText("1. Angled Photo")).toBeVisible();
  await expect(workflow.getByText("Snap slides or whiteboards from any seat in lectures or meetings")).toBeVisible();

  await expect(workflow.getByText("2. Detect Corners")).toBeVisible();
  await expect(workflow.getByText("Auto-detects slide boundary with precision loupe handles")).toBeVisible();

  await expect(workflow.getByText("3. Clean PDF")).toBeVisible();
  await expect(workflow.getByText("Corrects perspective, optimizes contrast, and exports sharp PDFs")).toBeVisible();

  // Action buttons
  const uploadBtn = component.getByRole("button", { name: /Click or drop images/i });
  const sampleBtn = component.getByRole("button", { name: "Try Sample Image" });
  await expect(uploadBtn).toBeVisible();
  await expect(sampleBtn).toBeVisible();

  // Photography tips
  const tips = component.getByText("Photography Tips for Best Results");
  await expect(tips).toBeVisible();
  await expect(component.getByText("Keep all 4 corners visible")).toBeHidden();
  await tips.click();
  await expect(component.getByText("Keep all 4 corners visible")).toBeVisible();
  await expect(component.getByText("Avoid glare and occlusions")).toBeVisible();
  await expect(component.getByText("Ensure clear edge contrast")).toBeVisible();
});

test("clicking upload and try sample image buttons dispatches actions", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="en" />);

  const uploadBtn = component.getByRole("button", { name: /Click or drop images/i });
  const sampleBtn = component.getByRole("button", { name: "Try Sample Image" });

  await expect(component.getByTestId("upload-status")).toHaveText("not-uploaded");
  await uploadBtn.click();
  await expect(component.getByTestId("upload-status")).toHaveText("uploaded");

  await expect(component.getByTestId("sample-status")).toHaveText("not-sampled");
  await sampleBtn.click();
  await expect(component.getByTestId("sample-status")).toHaveText("sampled");
});

test("disables action buttons when busy is true", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="en" initialBusy={true} />);

  const uploadBtn = component.getByRole("button", { name: /Click or drop images/i });
  const sampleBtn = component.getByRole("button", { name: "Try Sample Image" });

  await expect(uploadBtn).toBeDisabled();
  await expect(sampleBtn).toBeDisabled();
});

test("renders localized copy correctly in Simplified Chinese", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="zh-CN" />);

  await expect(component.getByText("把拍歪的 PPT 照片拉正，合并成 PDF")).toBeVisible();
  await expect(component.getByText(/100% 本地处理/i)).toBeVisible();
  await expect(component.getByText("1. 偏角抓拍")).toBeVisible();
  await expect(component.getByText("2. 智能贴边")).toBeVisible();
  await expect(component.getByText("3. 展平生成")).toBeVisible();
  await expect(component.getByRole("button", { name: "尝试示例图片" })).toBeVisible();
  await expect(component.getByText("拍摄小贴士 · 获得最佳校正效果")).toBeVisible();
});

test("renders localized copy correctly in Japanese", async ({ mount }) => {
  const component = await mount(<CanvasEmptyStateHarness initialLocale="ja" />);

  await expect(component.getByText("斜めに撮ったスライドを補正して PDF にまとめる")).toBeVisible();
  await expect(component.getByText(/100% ローカル処理/i)).toBeVisible();
  await expect(component.getByText("1. どこからでも撮影")).toBeVisible();
  await expect(component.getByText("2. スマート境界検出")).toBeVisible();
  await expect(component.getByText("3. まっすぐPDF化")).toBeVisible();
  await expect(component.getByRole("button", { name: "サンプル画像を試す" })).toBeVisible();
  await expect(component.getByText("きれいに補正するための撮影のコツ")).toBeVisible();
});

test("hides 3-step workflow on mobile to save screen space", async ({ mount, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const component = await mount(<CanvasEmptyStateHarness initialLocale="zh-CN" isMobile={true} />);

  await expect(component.getByText("1. 偏角抓拍")).toBeHidden();
  await expect(component.getByText("2. 智能贴边")).toBeHidden();
  await expect(component.getByText("3. 展平生成")).toBeHidden();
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

