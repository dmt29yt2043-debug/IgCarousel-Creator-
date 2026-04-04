export interface ParsedSlide {
  text: string;
  imageBrief: string;
}

export interface ParsedContent {
  title: string;
  slides: ParsedSlide[];
  captionIdea: string;
}

export function parseContent(raw: string): ParsedContent {
  const lines = raw.trim().split('\n');
  let title = '';
  let captionIdea = '';
  const slides: ParsedSlide[] = [];

  let currentSlide: ParsedSlide | null = null;
  let section: 'none' | 'title' | 'slides' | 'caption' = 'none';
  let field: 'none' | 'text' | 'image' = 'none';

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line.startsWith('TITLE:')) {
      section = 'title';
      title = line.replace('TITLE:', '').trim();
      continue;
    }
    if (line === 'SLIDES:') {
      section = 'slides';
      continue;
    }
    if (line.startsWith('CAPTION_IDEA:')) {
      section = 'caption';
      captionIdea = line.replace('CAPTION_IDEA:', '').trim();
      continue;
    }

    if (section === 'title' && !line.startsWith('SLIDES:') && title === '') {
      title = line;
      continue;
    }

    if (section === 'caption' && captionIdea === '') {
      captionIdea = line;
      continue;
    }

    if (section === 'slides') {
      // Check for numbered slide header like "1." or "2."
      if (/^\d+\./.test(line)) {
        if (currentSlide) slides.push(currentSlide);
        currentSlide = { text: '', imageBrief: '' };
        field = 'none';
        continue;
      }

      if (line.startsWith('TEXT:')) {
        field = 'text';
        const textVal = line.replace('TEXT:', '').trim();
        if (currentSlide && textVal) currentSlide.text = textVal;
        continue;
      }

      if (line.startsWith('IMAGE_BRIEF:')) {
        field = 'image';
        const imgVal = line.replace('IMAGE_BRIEF:', '').trim();
        if (currentSlide && imgVal) currentSlide.imageBrief = imgVal;
        continue;
      }

      // Continuation lines
      if (currentSlide && field === 'text' && line) {
        currentSlide.text += (currentSlide.text ? '\n' : '') + line;
      }
      if (currentSlide && field === 'image' && line) {
        currentSlide.imageBrief += (currentSlide.imageBrief ? ' ' : '') + line;
      }
    }
  }

  if (currentSlide) slides.push(currentSlide);

  return { title, slides, captionIdea };
}
