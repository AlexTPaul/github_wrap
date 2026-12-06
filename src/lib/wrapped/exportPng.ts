import { toPng } from "html-to-image";

export async function downloadElementAsPng(
  element: HTMLElement | null,
  filename: string,
): Promise<boolean> {
  if (!element) return false;
  try {
    const dataUrl = await toPng(element, {
      cacheBust: true,
      pixelRatio: 2,
      filter: (node) => {
        if (node instanceof HTMLElement && node.dataset.exportIgnore === "true") {
          return false;
        }
        return true;
      },
    });
    const link = document.createElement("a");
    link.download = `${filename}.png`;
    link.href = dataUrl;
    link.click();
    return true;
  } catch (err) {
    console.error("PNG export failed:", err);
    return false;
  }
}
