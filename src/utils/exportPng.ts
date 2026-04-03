import { toPng } from 'html-to-image';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

export async function exportSlide(element: HTMLElement, index: number): Promise<void> {
  const dataUrl = await toPng(element, { width: 1080, height: 1350, pixelRatio: 1, cacheBust: true });
  saveAs(dataUrl, `slide-${String(index + 1).padStart(2, '0')}.png`);
}

export async function exportAllSlides(elements: HTMLElement[]): Promise<void> {
  if (elements.length === 1) { await exportSlide(elements[0], 0); return; }
  const zip = new JSZip();
  for (let i = 0; i < elements.length; i++) {
    const dataUrl = await toPng(elements[i], { width: 1080, height: 1350, pixelRatio: 1, cacheBust: true });
    zip.file(`slide-${String(i + 1).padStart(2, '0')}.png`, dataUrl.split(',')[1], { base64: true });
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'carousel-slides.zip');
}
