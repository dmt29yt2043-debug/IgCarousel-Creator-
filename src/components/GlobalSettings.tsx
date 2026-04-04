import React, { useState, useMemo } from 'react';
import type { GlobalSettings as GlobalSettingsType, TemplateType, FontMode, AccentColor, SlideState } from '../store/useCarouselStore';
import { parseContent } from '../utils/contentParser';
import { ImageLibrary } from './ImageLibrary';
import './GlobalSettings.css';

interface Props {
  settings: GlobalSettingsType;
  onUpdate: (updates: Partial<GlobalSettingsType>) => void;
  onApplyToAll: () => void;
  onExportAll: () => void;
  onReset: () => void;
  onLoadDemo: () => void;
  onExportJSON: () => void;
  onImportJSON: () => void;
  onImportContent: (slides: Partial<SlideState>[]) => void;
  onAutoAssignImages: (dataUrls: string[]) => void;
  slideCount: number;
  onAddSlide: () => void;
}

export const GlobalSettings: React.FC<Props> = ({
  settings, onUpdate, onApplyToAll, onExportAll, onReset, onLoadDemo, onExportJSON, onImportJSON, onImportContent, onAutoAssignImages, slideCount, onAddSlide,
}) => {
  const [contentText, setContentText] = useState('');
  const parsed = useMemo(() => parseContent(contentText), [contentText]);

  const handleDistribute = () => {
    if (parsed.slides.length === 0) return;
    const newSlides: Partial<SlideState>[] = parsed.slides.map((s) => ({
      text: s.text,
    }));
    onImportContent(newSlides);
    setContentText('');
  };

  return (
    <div className="global-settings">
      <div className="global-settings__section">
        <h3>Content Import</h3>
        <div className="gs-content-import">
          <textarea
            className="gs-content-textarea"
            value={contentText}
            onChange={(e) => setContentText(e.target.value)}
            placeholder={`Вставьте текст:\n\nSLIDES:\n1.\nTEXT: Текст первого слайда\n\n2.\nTEXT: Текст второго слайда`}
          />
          <div className="gs-content-info">
            <span className="gs-content-count">
              {parsed.slides.length > 0
                ? `${parsed.slides.length} слайд(ов)`
                : 'Нет слайдов'}
            </span>
            <button
              className="gs-btn gs-btn--import"
              onClick={handleDistribute}
              disabled={parsed.slides.length === 0}
            >
              Раскидать по слайдам
            </button>
          </div>
        </div>
      </div>
      <div className="global-settings__section">
        <ImageLibrary onAutoAssign={onAutoAssignImages} />
      </div>
      <div className="global-settings__section">
        <h3>Global Settings</h3>
        <div className="gs-field">
          <label>Default Template</label>
          <select value={settings.defaultTemplate} onChange={(e) => onUpdate({ defaultTemplate: e.target.value as TemplateType })}>
            <option value="editorial-overlay">Editorial Overlay</option>
            <option value="clean-statement">Clean Statement</option>
          </select>
        </div>
        <div className="gs-field">
          <label>Default Accent</label>
          <select value={settings.defaultAccentColor} onChange={(e) => onUpdate({ defaultAccentColor: e.target.value as AccentColor })}>
            <option value="#15F4EE">Turquoise</option>
            <option value="#E17BF3">Purple</option>
          </select>
        </div>
        <div className="gs-field">
          <label>Font Mode</label>
          <select value={settings.fontMode} onChange={(e) => onUpdate({ fontMode: e.target.value as FontMode })}>
            <option value="auto">Auto</option>
            <option value="soyuz">Soyuz Grotesk</option>
            <option value="anonymous">Anonymous Pro</option>
          </select>
        </div>
        <div className="gs-field">
          <label>Text Align</label>
          <select value={settings.textAlign} onChange={(e) => onUpdate({ textAlign: e.target.value as 'left' | 'center' | 'right' })}>
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
        <div className="gs-field">
          <label>Overlay: {Math.round(settings.overlayOpacity * 100)}%</label>
          <input type="range" min="0" max="1" step="0.05" value={settings.overlayOpacity}
            onChange={(e) => onUpdate({ overlayOpacity: parseFloat(e.target.value) })} />
        </div>
        <div className="gs-field">
          <label>Font Size: {settings.fontSize ?? 'Auto'}</label>
          <div className="gs-font-size">
            <input type="range" min="24" max="96" value={settings.fontSize ?? 56}
              onChange={(e) => onUpdate({ fontSize: parseInt(e.target.value) })} />
            <button className="btn-small" onClick={() => onUpdate({ fontSize: null })}>Auto</button>
          </div>
        </div>
        <button className="gs-btn gs-btn--accent" onClick={onApplyToAll}>Apply to All Slides</button>
      </div>
      <div className="global-settings__section">
        <h3>Padding</h3>
        <div className="gs-padding-grid">
          <div className="gs-field">
            <label>Top: {settings.paddingTop}px</label>
            <input type="range" min="0" max="200" value={settings.paddingTop} onChange={(e) => onUpdate({ paddingTop: parseInt(e.target.value) })} />
          </div>
          <div className="gs-field">
            <label>Bottom: {settings.paddingBottom}px</label>
            <input type="range" min="0" max="200" value={settings.paddingBottom} onChange={(e) => onUpdate({ paddingBottom: parseInt(e.target.value) })} />
          </div>
          <div className="gs-field">
            <label>Left: {settings.paddingLeft}px</label>
            <input type="range" min="0" max="200" value={settings.paddingLeft} onChange={(e) => onUpdate({ paddingLeft: parseInt(e.target.value) })} />
          </div>
          <div className="gs-field">
            <label>Right: {settings.paddingRight}px</label>
            <input type="range" min="0" max="200" value={settings.paddingRight} onChange={(e) => onUpdate({ paddingRight: parseInt(e.target.value) })} />
          </div>
        </div>
      </div>
      <div className="global-settings__section">
        <h3>Actions</h3>
        <button className="gs-btn" onClick={onAddSlide} disabled={slideCount >= 10}>+ Add Slide ({slideCount}/10)</button>
        <button className="gs-btn gs-btn--export" onClick={onExportAll}>Export All PNG</button>
        <button className="gs-btn" onClick={onExportJSON}>Export Project JSON</button>
        <button className="gs-btn" onClick={onImportJSON}>Import Project JSON</button>
        <button className="gs-btn" onClick={onLoadDemo}>Load Demo</button>
        <button className="gs-btn gs-btn--danger" onClick={onReset}>Reset Project</button>
      </div>
    </div>
  );
};
