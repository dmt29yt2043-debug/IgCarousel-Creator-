export interface TextSegment {
  text: string;
  color?: string;
}

const COLOR_MAP: Record<string, string> = {
  purple: '#E17BF3',
  cyan: '#15F4EE',
  turquoise: '#15F4EE',
  white: '#FFFFFF',
  black: '#000000',
};

export function parseAccentText(input: string, accentColor?: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /\{(?:(\w+):)?([^}]+)\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: input.slice(lastIndex, match.index) });
    }
    const colorKey = match[1];
    let color: string;
    if (colorKey) {
      const key = colorKey.toLowerCase();
      color = COLOR_MAP[key] || key;
    } else {
      color = accentColor || '#15F4EE';
    }
    segments.push({ text: match[2], color });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex) });
  }

  return segments;
}

export function stripAccentMarkers(input: string): string {
  return input.replace(/\{(?:\w+:)?([^}]+)\}/g, '$1');
}

export function countVisibleChars(input: string): number {
  return stripAccentMarkers(input).length;
}
