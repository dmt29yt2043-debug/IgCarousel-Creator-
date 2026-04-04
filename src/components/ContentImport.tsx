import React, { useState, useMemo } from 'react';
import type { SlideState } from '../store/useCarouselStore';
import { parseContent } from '../utils/contentParser';
import './ContentImport.css';

interface Props {
  onImport: (slides: Partial<SlideState>[]) => void;
  onClose: () => void;
}

export const ContentImport: React.FC<Props> = ({ onImport, onClose }) => {
  const [raw, setRaw] = useState('');

  const parsed = useMemo(() => parseContent(raw), [raw]);

  const handleImport = () => {
    if (parsed.slides.length === 0) return;
    const newSlides: Partial<SlideState>[] = parsed.slides.map((s) => ({
      text: s.text,
    }));
    onImport(newSlides);
    onClose();
  };

  return (
    <div className="content-import-overlay" onClick={onClose}>
      <div className="content-import-modal" onClick={(e) => e.stopPropagation()}>
        <h3>Import Content</h3>
        <p className="ci-hint">
          Paste your content block below. Format: TITLE:, SLIDES: with numbered items containing TEXT: and IMAGE_BRIEF:, CAPTION_IDEA:. Each TEXT: block becomes a slide.
        </p>
        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder={`TITLE: My Carousel\n\nSLIDES:\n1.\nTEXT: First slide text with {accent words}\nIMAGE_BRIEF: description\n\n2.\nTEXT: Second slide text\nIMAGE_BRIEF: description\n\nCAPTION_IDEA: Caption here`}
        />
        <div className="ci-footer">
          <span className="ci-count">
            {parsed.slides.length > 0
              ? `${parsed.slides.length} slide${parsed.slides.length > 1 ? 's' : ''} detected`
              : 'No slides detected'}
          </span>
          <div className="ci-actions">
            <button className="ci-btn" onClick={onClose}>Cancel</button>
            <button
              className="ci-btn ci-btn--primary"
              onClick={handleImport}
              disabled={parsed.slides.length === 0}
            >
              Import {parsed.slides.length} Slide{parsed.slides.length !== 1 ? 's' : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
