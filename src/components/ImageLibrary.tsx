import React, { useCallback, useRef, useState } from 'react';
import { useImageLibrary, type LibraryImage } from '../store/useImageLibrary';
import './ImageLibrary.css';

interface Props {
  onAutoAssign: (dataUrls: string[]) => void;
}

export const ImageLibrary: React.FC<Props> = ({ onAutoAssign }) => {
  const { images, loading, addImages, removeImage, clearAll } = useImageLibrary();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [draggedImage, setDraggedImage] = useState<LibraryImage | null>(null);
  const [previewImage, setPreviewImage] = useState<LibraryImage | null>(null);

  const handleFiles = useCallback((files: FileList | File[]) => {
    addImages(Array.from(files));
  }, [addImages]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleAutoAssign = () => {
    const urls = images.slice(0, 10).map((img) => img.dataUrl);
    onAutoAssign(urls);
  };

  const handleThumbDragStart = useCallback((e: React.DragEvent, img: LibraryImage) => {
    setDraggedImage(img);
    e.dataTransfer.setData('application/x-library-image', JSON.stringify({ id: img.id, dataUrl: img.dataUrl }));
    e.dataTransfer.effectAllowed = 'copy';
  }, []);

  const handleThumbDragEnd = useCallback(() => {
    setDraggedImage(null);
  }, []);

  const handleThumbClick = useCallback((img: LibraryImage) => {
    setPreviewImage(img);
  }, []);

  return (
    <div className="image-library">
      <h3>Image Library</h3>

      <div
        className={`il-drop-zone ${dragOver ? 'il-drop-zone--active' : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
      >
        {loading ? (
          <span>Converting...</span>
        ) : (
          <>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span>Drop images or click (HEIC OK)</span>
          </>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.heic,.heif"
        multiple
        onChange={(e) => { if (e.target.files) handleFiles(e.target.files); e.target.value = ''; }}
        style={{ display: 'none' }}
      />

      {images.length > 0 && (
        <>
          <div className="il-thumbs">
            {images.map((img) => (
              <div
                key={img.id}
                className={`il-thumb ${draggedImage?.id === img.id ? 'il-thumb--dragging' : ''}`}
                draggable
                onDragStart={(e) => handleThumbDragStart(e, img)}
                onDragEnd={handleThumbDragEnd}
                onClick={() => handleThumbClick(img)}
                title={img.name}
              >
                <img src={img.dataUrl} alt={img.name} />
                <button className="il-thumb-remove" onClick={(e) => { e.stopPropagation(); removeImage(img.id); }}>&times;</button>
              </div>
            ))}
          </div>
          <div className="il-actions">
            <button className="gs-btn gs-btn--import" onClick={handleAutoAssign}>
              Раскидать по порядку
            </button>
            <button className="gs-btn gs-btn--danger" onClick={clearAll}>
              Очистить
            </button>
          </div>
        </>
      )}

      {previewImage && (
        <div className="il-lightbox" onClick={() => setPreviewImage(null)}>
          <div className="il-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={previewImage.dataUrl} alt={previewImage.name} />
            <div className="il-lightbox-footer">
              <span className="il-lightbox-name">{previewImage.name}</span>
              <button className="il-lightbox-close" onClick={() => setPreviewImage(null)}>&times;</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
