import React from 'react';
import type { GlobalSettings as GS, TemplateType, FontMode, AccentColor } from '../store/useCarouselStore';
import './GlobalSettings.css';

interface Props {
  settings: GS; onUpdate: (u: Partial<GS>) => void; onApplyToAll: () => void; onExportAll: () => void;
  onReset: () => void; onLoadDemo: () => void; onExportJSON: () => void; onImportJSON: () => void;
  slideCount: number; onAddSlide: () => void;
}

export const GlobalSettings: React.FC<Props> = ({ settings: s, onUpdate, onApplyToAll, onExportAll, onReset, onLoadDemo, onExportJSON, onImportJSON, slideCount, onAddSlide }) => (
  <div className="global-settings">
    <div className="global-settings__section">
      <h3>Global Settings</h3>
      <div className="gs-field"><label>Template</label>
        <select value={s.defaultTemplate} onChange={(e) => onUpdate({ defaultTemplate: e.target.value as TemplateType })}>
          <option value="editorial-overlay">Editorial Overlay</option><option value="clean-statement">Clean Statement</option>
        </select></div>
      <div className="gs-field"><label>Accent</label>
        <select value={s.defaultAccentColor} onChange={(e) => onUpdate({ defaultAccentColor: e.target.value as AccentColor })}>
          <option value="#15F4EE">Turquoise</option><option value="#E17BF3">Purple</option>
        </select></div>
      <div className="gs-field"><label>Font</label>
        <select value={s.fontMode} onChange={(e) => onUpdate({ fontMode: e.target.value as FontMode })}>
          <option value="auto">Auto</option><option value="soyuz">Soyuz Grotesk</option><option value="anonymous">Anonymous Pro</option>
        </select></div>
      <div className="gs-field"><label>Align</label>
        <select value={s.textAlign} onChange={(e) => onUpdate({ textAlign: e.target.value as 'left' | 'center' | 'right' })}>
          <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
        </select></div>
      <div className="gs-field"><label>Overlay: {Math.round(s.overlayOpacity * 100)}%</label>
        <input type="range" min="0" max="1" step="0.05" value={s.overlayOpacity} onChange={(e) => onUpdate({ overlayOpacity: parseFloat(e.target.value) })} /></div>
      <div className="gs-field"><label>Size: {s.fontSize ?? 'Auto'}</label>
        <div className="gs-font-size">
          <input type="range" min="24" max="96" value={s.fontSize ?? 56} onChange={(e) => onUpdate({ fontSize: parseInt(e.target.value) })} />
          <button className="btn-small" onClick={() => onUpdate({ fontSize: null })}>Auto</button>
        </div></div>
      <button className="gs-btn gs-btn--accent" onClick={onApplyToAll}>Apply to All</button>
    </div>
    <div className="global-settings__section">
      <h3>Padding</h3>
      <div className="gs-padding-grid">
        <div className="gs-field"><label>Top: {s.paddingTop}px</label><input type="range" min="0" max="200" value={s.paddingTop} onChange={(e) => onUpdate({ paddingTop: parseInt(e.target.value) })} /></div>
        <div className="gs-field"><label>Bottom: {s.paddingBottom}px</label><input type="range" min="0" max="200" value={s.paddingBottom} onChange={(e) => onUpdate({ paddingBottom: parseInt(e.target.value) })} /></div>
        <div className="gs-field"><label>Left: {s.paddingLeft}px</label><input type="range" min="0" max="200" value={s.paddingLeft} onChange={(e) => onUpdate({ paddingLeft: parseInt(e.target.value) })} /></div>
        <div className="gs-field"><label>Right: {s.paddingRight}px</label><input type="range" min="0" max="200" value={s.paddingRight} onChange={(e) => onUpdate({ paddingRight: parseInt(e.target.value) })} /></div>
      </div>
    </div>
    <div className="global-settings__section">
      <h3>Actions</h3>
      <button className="gs-btn" onClick={onAddSlide} disabled={slideCount >= 10}>+ Add Slide ({slideCount}/10)</button>
      <button className="gs-btn gs-btn--export" onClick={onExportAll}>Export All PNG</button>
      <button className="gs-btn" onClick={onExportJSON}>Export JSON</button>
      <button className="gs-btn" onClick={onImportJSON}>Import JSON</button>
      <button className="gs-btn" onClick={onLoadDemo}>Load Demo</button>
      <button className="gs-btn gs-btn--danger" onClick={onReset}>Reset</button>
    </div>
  </div>
);
