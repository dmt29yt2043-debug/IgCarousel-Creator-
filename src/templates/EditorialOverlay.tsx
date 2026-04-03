import React from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { parseAccentText } from '../utils/textParser';
import { getAutoFontSize, getEffectiveFont, getFontFamily, getLineHeight } from '../utils/autoSize';

interface Props { slide: SlideState; globalSettings: GlobalSettings; }

export const EditorialOverlay: React.FC<Props> = ({ slide, globalSettings }) => {
  const fontSize = slide.fontSize ?? globalSettings.fontSize ?? getAutoFontSize(slide.text, slide.fontMode);
  const font = getEffectiveFont(slide.text, slide.fontMode);
  const lines = slide.text.split('\n');
  const p = { left: globalSettings.paddingLeft, right: globalSettings.paddingRight, top: globalSettings.paddingTop, bottom: globalSettings.paddingBottom };

  return (
    <div style={{ width: 1080, height: 1350, position: 'relative', overflow: 'hidden', backgroundColor: '#111' }}>
      {slide.image && <img src={slide.image} alt="" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: slide.fitMode, objectPosition: `${slide.imageX}% ${slide.imageY}%`, transform: `scale(${slide.imageZoom})` }} />}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: `rgba(0,0,0,${slide.overlayOpacity})` }} />
      <div style={{ position: 'absolute', left: p.left, right: p.right, bottom: p.bottom, top: p.top, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 840 }}>
        <div style={{ fontFamily: getFontFamily(font), fontSize, lineHeight: getLineHeight(font), color: '#FFF', textAlign: slide.textAlign, wordBreak: 'break-word' }}>
          {lines.map((line, i) => (
            <div key={i} style={{ minHeight: line === '' ? '0.5em' : undefined }}>
              {parseAccentText(line).map((seg, j) => <span key={j} style={seg.color ? { color: seg.color } : undefined}>{seg.text}</span>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
