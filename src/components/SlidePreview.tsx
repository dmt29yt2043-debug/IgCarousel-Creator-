import React from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { EditorialOverlay } from '../templates/EditorialOverlay';
import { CleanStatement } from '../templates/CleanStatement';

interface Props { slide: SlideState; globalSettings: GlobalSettings; previewRef?: React.Ref<HTMLDivElement>; }
const SCALE = 0.3;

export const SlidePreview: React.FC<Props> = ({ slide, globalSettings, previewRef }) => {
  const Template = slide.template === 'editorial-overlay' ? EditorialOverlay : CleanStatement;
  return (
    <div style={{ width: 1080 * SCALE, height: 1350 * SCALE, overflow: 'hidden', borderRadius: 8, border: '1px solid #333', flexShrink: 0 }}>
      <div ref={previewRef} style={{ width: 1080, height: 1350, transform: `scale(${SCALE})`, transformOrigin: 'top left' }}>
        <Template slide={slide} globalSettings={globalSettings} />
      </div>
    </div>
  );
};
