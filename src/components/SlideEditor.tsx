import React, { useCallback } from 'react';
import type { SlideState, TemplateType, FontMode, FitMode, AccentColor } from '../store/useCarouselStore';
import { countVisibleChars } from '../utils/textParser';
import './SlideEditor.css';

interface Props {
  slide: SlideState; index: number; totalSlides: number;
  onUpdate: (updates: Partial<SlideState>) => void; onDuplicate: () => void; onClear: () => void;
  onRemove: () => void; onToggleVisibility: () => void; onMove: (direction: 'up' | 'down') => void; onExport: () => void;
}

function wrapWord(text: string, color: 'purple' | 'cyan'): string {
  return `{${color}:${text}}`;
}

export const SlideEditor: React.FC<Props> = ({ slide, index, totalSlides, onUpdate, onDuplicate, onClear, onRemove, onToggleVisibility, onMove, onExport }) => {
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onUpdate({ image: reader.result as string });
    reader.readAsDataURL(file);
  }, [onUpdate]);

  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleColorWrap = useCallback((color: 'purple' | 'cyan') => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = slide.text;
    if (start === end) return; // nothing selected
    const selected = text.slice(start, end);
    const wrapped = wrapWord(selected, color);
    const newText = text.slice(0, start) + wrapped + text.slice(end);
    onUpdate({ text: newText });
    // restore cursor after React re-render
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start, start + wrapped.length);
    }, 0);
  }, [slide.text, onUpdate]);

  return (
    <div className={`slide-editor ${!slide.visible ? 'slide-editor--hidden' : ''}`}>
      <div className="slide-editor__header">
        <span className="slide-editor__number">#{index + 1}</span>
        <div className="slide-editor__header-actions">
          <button onClick={() => onMove('up')} disabled={index === 0}>&#8593;</button>
          <button onClick={() => onMove('down')} disabled={index === totalSlides - 1}>&#8595;</button>
          <button onClick={onToggleVisibility}>{slide.visible ? '\u25C9' : '\u25CE'}</button>
          <button onClick={onDuplicate}>+</button>
          <button onClick={onClear}>C</button>
          <button onClick={onRemove} className="btn-danger">&times;</button>
        </div>
      </div>
      <div className="slide-editor__body">
        <div className="field">
          <label>Text <span className="char-count">{countVisibleChars(slide.text)} chars</span></label>
          <textarea ref={textareaRef} value={slide.text} onChange={(e) => onUpdate({ text: e.target.value })}
            placeholder="Enter slide text..." rows={4} />
          <div className="color-buttons">
            <button className="color-btn color-btn--cyan" onClick={() => handleColorWrap('cyan')} title="Wrap selected text in cyan">
              <span className="color-dot" style={{ background: '#15F4EE' }}></span> Cyan
            </button>
            <button className="color-btn color-btn--purple" onClick={() => handleColorWrap('purple')} title="Wrap selected text in purple">
              <span className="color-dot" style={{ background: '#E17BF3' }}></span> Purple
            </button>
            <span className="color-hint">Select text, then click color</span>
          </div>
        </div>
        <div className="field">
          <label>Image</label>
          <div className="image-controls">
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {slide.image && <button className="btn-small" onClick={() => onUpdate({ image: null })}>Remove</button>}
          </div>
        </div>
        <div className="field-row">
          <div className="field field--half"><label>Template</label>
            <select value={slide.template} onChange={(e) => onUpdate({ template: e.target.value as TemplateType })}>
              <option value="editorial-overlay">Editorial Overlay</option><option value="clean-statement">Clean Statement</option>
            </select></div>
          <div className="field field--half"><label>Font</label>
            <select value={slide.fontMode} onChange={(e) => onUpdate({ fontMode: e.target.value as FontMode })}>
              <option value="auto">Auto</option><option value="soyuz">Soyuz Grotesk</option><option value="anonymous">Anonymous Pro</option>
            </select></div>
        </div>
        <div className="field-row">
          <div className="field field--half"><label>Accent</label>
            <select value={slide.accentColor} onChange={(e) => onUpdate({ accentColor: e.target.value as AccentColor })}>
              <option value="#15F4EE">Turquoise</option><option value="#E17BF3">Purple</option>
            </select></div>
          <div className="field field--half"><label>Align</label>
            <select value={slide.textAlign} onChange={(e) => onUpdate({ textAlign: e.target.value as 'left' | 'center' | 'right' })}>
              <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
            </select></div>
        </div>
        {slide.template === 'editorial-overlay' && <div className="field">
          <label>Overlay: {Math.round(slide.overlayOpacity * 100)}%</label>
          <input type="range" min="0" max="1" step="0.05" value={slide.overlayOpacity} onChange={(e) => onUpdate({ overlayOpacity: parseFloat(e.target.value) })} />
        </div>}
        <div className="field-row">
          <div className="field field--half"><label>Fit</label>
            <select value={slide.fitMode} onChange={(e) => onUpdate({ fitMode: e.target.value as FitMode })}>
              <option value="cover">Cover</option><option value="contain">Contain</option>
            </select></div>
          <div className="field field--half"><label>Zoom: {slide.imageZoom.toFixed(1)}x</label>
            <input type="range" min="0.5" max="3" step="0.1" value={slide.imageZoom} onChange={(e) => onUpdate({ imageZoom: parseFloat(e.target.value) })} /></div>
        </div>
        <div className="field-row">
          <div className="field field--half"><label>X: {slide.imageX}%</label>
            <input type="range" min="0" max="100" value={slide.imageX} onChange={(e) => onUpdate({ imageX: parseInt(e.target.value) })} /></div>
          <div className="field field--half"><label>Y: {slide.imageY}%</label>
            <input type="range" min="0" max="100" value={slide.imageY} onChange={(e) => onUpdate({ imageY: parseInt(e.target.value) })} /></div>
        </div>
        <div className="field"><label>Size: {slide.fontSize ?? 'Auto'}</label>
          <div className="font-size-control">
            <input type="range" min="24" max="96" value={slide.fontSize ?? 56} onChange={(e) => onUpdate({ fontSize: parseInt(e.target.value) })} />
            <button className="btn-small" onClick={() => onUpdate({ fontSize: null })}>Auto</button>
          </div>
        </div>
        <button className="btn-export" onClick={onExport}>Export PNG</button>
      </div>
    </div>
  );
};
