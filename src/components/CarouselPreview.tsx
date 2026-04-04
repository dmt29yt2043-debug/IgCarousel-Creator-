import React, { useState } from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { EditorialOverlay } from '../templates/EditorialOverlay';
import { CleanStatement } from '../templates/CleanStatement';
import './CarouselPreview.css';

interface Props {
  slides: SlideState[];
  globalSettings: GlobalSettings;
  onExportAll: () => void;
}

const PREVIEW_WIDTH = 360;

export const CarouselPreview: React.FC<Props> = ({ slides, globalSettings, onExportAll }) => {
  const visibleSlides = slides.filter((s) => s.visible);
  const [current, setCurrent] = useState(0);

  if (visibleSlides.length === 0) return null;

  const safeIndex = Math.min(current, visibleSlides.length - 1);
  const slide = visibleSlides[safeIndex];
  const Template = slide.template === 'editorial-overlay' ? EditorialOverlay : CleanStatement;
  const scale = PREVIEW_WIDTH / 1080;

  return (
    <div className="carousel-preview">
      <div className="cp-phone">
        <div className="cp-header">
          <div className="cp-avatar" />
          <span className="cp-username">username</span>
          <span className="cp-dots">•••</span>
        </div>
        <div className="cp-viewport">
          <div style={{ width: 1080, height: 1350, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
            <Template slide={slide} globalSettings={globalSettings} />
          </div>
          {safeIndex > 0 && (
            <button className="cp-arrow cp-arrow--left" onClick={() => setCurrent(safeIndex - 1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="none"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
            </button>
          )}
          {safeIndex < visibleSlides.length - 1 && (
            <button className="cp-arrow cp-arrow--right" onClick={() => setCurrent(safeIndex + 1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="none"><path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/></svg>
            </button>
          )}
          <div className="cp-counter">{safeIndex + 1} / {visibleSlides.length}</div>
        </div>
        <div className="cp-dots-row">
          {visibleSlides.map((_, i) => (
            <button
              key={i}
              className={`cp-dot ${i === safeIndex ? 'cp-dot--active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
        <div className="cp-actions">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          <div style={{ flex: 1 }} />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        </div>
      </div>
      <button className="cp-download" onClick={onExportAll}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Скачать все ({visibleSlides.length})
      </button>
    </div>
  );
};
