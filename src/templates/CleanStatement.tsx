import React from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { parseAccentText } from '../utils/textParser';
import { getAutoFontSize, getEffectiveFont, getFontFamily, getLineHeight } from '../utils/autoSize';

interface Props {
  slide: SlideState;
  globalSettings: GlobalSettings;
}

export const CleanStatement: React.FC<Props> = ({ slide, globalSettings }) => {
  const fontSize = slide.fontSize ?? globalSettings.fontSize ?? getAutoFontSize(slide.text, slide.fontMode);
  const font = getEffectiveFont(slide.text, slide.fontMode);
  const lines = slide.text.split('\n');

  const padding = {
    left: globalSettings.paddingLeft,
    right: globalSettings.paddingRight,
    top: globalSettings.paddingTop,
    bottom: globalSettings.paddingBottom,
  };

  return (
    <div style={{ width: 1080, height: 1350, position: 'relative', overflow: 'hidden', backgroundColor: '#FAFAFA' }}>
      {slide.image && (
        <div style={{ position: 'absolute', top: padding.top, right: padding.right, width: 200, height: 200, borderRadius: 16, overflow: 'hidden', opacity: 0.9 }}>
          <img src={slide.image} alt="" style={{
            width: `${slide.imageZoom * 100}%`, height: `${slide.imageZoom * 100}%`,
            objectFit: 'cover',
            objectPosition: `${slide.imageX}% ${slide.imageY}%`,
            position: 'absolute',
            left: `${(100 - slide.imageZoom * 100) * (slide.imageX / 100)}%`,
            top: `${(100 - slide.imageZoom * 100) * (slide.imageY / 100)}%`,
          }} />
        </div>
      )}
      <div style={{ position: 'absolute', left: padding.left, right: padding.right, top: padding.top, bottom: padding.bottom, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 840 }}>
        <div style={{ fontFamily: getFontFamily(font), fontSize, lineHeight: getLineHeight(font), color: '#111111', textAlign: slide.textAlign, wordBreak: 'break-word' }}>
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} style={{ minHeight: line === '' ? '0.5em' : undefined }}>
              {parseAccentText(line, slide.accentColor).map((seg, segIdx) => (
                <span key={segIdx} style={seg.color ? { color: seg.color } : undefined}>{seg.text}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
