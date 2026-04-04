import { toPng } from 'html-to-image';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

async function captureSlide(element: HTMLElement): Promise<string> {
  // Temporarily reset transform for full-res capture
  const originalTransform = element.style.transform;
  const originalTransformOrigin = element.style.transformOrigin;
  element.style.transform = 'none';
  element.style.transformOrigin = '';

  try {
    const dataUrl = await toPng(element, {
      width: 1080,
      height: 1350,
      pixelRatio: 1,
      cacheBust: true,
    });
    return dataUrl;
  } finally {
    element.style.transform = originalTransform;
    element.style.transformOrigin = originalTransformOrigin;
  }
}

export async function exportSlide(element: HTMLElement, index: number): Promise<void> {
  const dataUrl = await captureSlide(element);
  saveAs(dataUrl, `slide-${String(index + 1).padStart(2, '0')}.png`);
}

export async function exportAllSlides(elements: HTMLElement[]): Promise<void> {
  if (elements.length === 1) {
    await exportSlide(elements[0], 0);
    return;
  }

  const zip = new JSZip();

  for (let i = 0; i < elements.length; i++) {
    const dataUrl = await captureSlide(elements[i]);
    const base64 = dataUrl.split(',')[1];
    zip.file(`slide-${String(i + 1).padStart(2, '0')}.png`, base64, { base64: true });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'carousel-slides.zip');
}
