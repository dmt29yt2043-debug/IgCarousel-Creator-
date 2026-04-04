import type { FontMode } from '../store/useCarouselStore';
import { countVisibleChars } from './textParser';

export function getAutoFontSize(text: string, fontMode: FontMode): number {
  const len = countVisibleChars(text);
  const font = getEffectiveFont(text, fontMode);

  if (font === 'soyuz') {
    if (len <= 30) return 72;
    if (len <= 60) return 64;
    if (len <= 100) return 56;
    if (len <= 160) return 48;
    return 42;
  } else {
    if (len <= 30) return 62;
    if (len <= 60) return 54;
    if (len <= 100) return 48;
    if (len <= 160) return 42;
    return 36;
  }
}

export function getEffectiveFont(text: string, fontMode: FontMode): 'soyuz' | 'anonymous' {
  if (fontMode === 'soyuz') return 'soyuz';
  if (fontMode === 'anonymous') return 'anonymous';
  const len = countVisibleChars(text);
  return len <= 80 ? 'soyuz' : 'anonymous';
}

export function getFontFamily(font: 'soyuz' | 'anonymous'): string {
  return font === 'soyuz'
    ? "'Soyuz Grotesk', 'Inter', 'Helvetica Neue', sans-serif"
    : "'Anonymous Pro', 'Courier New', monospace";
}

export function getLineHeight(font: 'soyuz' | 'anonymous'): number {
  return font === 'soyuz' ? 1.15 : 1.3;
}
