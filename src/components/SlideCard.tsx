import React, { useRef, useCallback } from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { SlideEditor } from './SlideEditor';
import { SlidePreview } from './SlidePreview';
import { exportSlide } from '../utils/exportPng';

interface Props {
  slide: SlideState;
  index: number;
  totalSlides: number;
  globalSettings: GlobalSettings;
  onUpdate: (updates: Partial<SlideState>) => void;
  onDuplicate: () => void;
  onClear: () => void;
  onRemove: () => void;
  onToggleVisibility: () => void;
  onMove: (direction: 'up' | 'down') => void;
  registerRef: (el: HTMLDivElement | null) => void;
}

export const SlideCard: React.FC<Props> = ({
  slide, index, totalSlides, globalSettings, onUpdate, onDuplicate, onClear, onRemove, onToggleVisibility, onMove, registerRef,
}) => {
  const previewRef = useRef<HTMLDivElement>(null);

  const handleExport = useCallback(async () => {
    if (previewRef.current) await exportSlide(previewRef.current, index);
  }, [index]);

  const handleDropImage = useCallback((dataUrl: string) => {
    onUpdate({ image: dataUrl });
  }, [onUpdate]);

  const handleRemoveImage = useCallback(() => {
    onUpdate({ image: null });
  }, [onUpdate]);

  return (
    <div className="slide-card">
      <SlidePreview slide={slide} globalSettings={globalSettings}
        previewRef={(el: HTMLDivElement | null) => {
          (previewRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
          registerRef(el);
        }}
        onDropImage={handleDropImage}
        onRemoveImage={handleRemoveImage}
      />
      <SlideEditor slide={slide} index={index} totalSlides={totalSlides}
        onUpdate={onUpdate} onDuplicate={onDuplicate} onClear={onClear}
        onRemove={onRemove} onToggleVisibility={onToggleVisibility}
        onMove={onMove} onExport={handleExport}
      />
    </div>
  );
};
