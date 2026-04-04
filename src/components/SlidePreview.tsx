import React, { useState, useCallback } from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { EditorialOverlay } from '../templates/EditorialOverlay';
import { CleanStatement } from '../templates/CleanStatement';
import { convertIfHeic } from '../utils/heicConvert';

interface Props {
  slide: SlideState;
  globalSettings: GlobalSettings;
  previewRef?: React.Ref<HTMLDivElement>;
  onDropImage?: (dataUrl: string) => void;
  onRemoveImage?: () => void;
}

const SCALE = 0.22;

export const SlidePreview: React.FC<Props> = ({ slide, globalSettings, previewRef, onDropImage, onRemoveImage }) => {
  const Template = slide.template === 'editorial-overlay' ? EditorialOverlay : CleanStatement;
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (!onDropImage) return;

    // 1. Try library image drag
    const data = e.dataTransfer.getData('application/x-library-image');
    if (data) {
      try {
        const parsed = JSON.parse(data);
        onDropImage(parsed.dataUrl);
        return;
      } catch { /* ignore */ }
    }

    // 2. Try file drop (from desktop / finder)
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type.startsWith('image/') || file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif'))) {
      const converted = await convertIfHeic(file);
      const reader = new FileReader();
      reader.onload = () => onDropImage(reader.result as string);
      reader.readAsDataURL(converted);
    }
  }, [onDropImage]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => setDragOver(false), []);

  return (
    <div
      style={{
        width: 1080 * SCALE,
        height: 1350 * SCALE,
        overflow: 'hidden',
        borderRadius: 8,
        border: dragOver ? '2px solid #7b61ff' : '1px solid #e2e2e6',
        flexShrink: 0,
        position: 'relative',
        boxSizing: 'border-box',
      }}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div ref={previewRef} style={{ width: 1080, height: 1350, transform: `scale(${SCALE})`, transformOrigin: 'top left' }}>
        <Template slide={slide} globalSettings={globalSettings} />
      </div>
      {slide.image && onRemoveImage && (
        <button
          onClick={onRemoveImage}
          style={{
            position: 'absolute', top: 6, right: 6, width: 22, height: 22,
            borderRadius: '50%', background: 'rgba(0,0,0,0.6)', color: '#fff',
            border: 'none', fontSize: 14, cursor: 'pointer', zIndex: 3,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            lineHeight: 1,
          }}
          title="Remove image"
        >&times;</button>
      )}
      {dragOver && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(123, 97, 255, 0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none', borderRadius: 8,
        }}>
          <span style={{ color: '#7b61ff', fontSize: 14, fontWeight: 600, background: '#fff', padding: '4px 12px', borderRadius: 6 }}>
            Drop here
          </span>
        </div>
      )}
    </div>
  );
};
