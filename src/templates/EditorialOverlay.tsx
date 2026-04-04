import React from 'react';
import type { SlideState, GlobalSettings } from '../store/useCarouselStore';
import { parseAccentText } from '../utils/textParser';
import { getAutoFontSize, getEffectiveFont, getFontFamily, getLineHeight } from '../utils/autoSize';

interface Props {
  slide: SlideState;
  globalSettings: GlobalSettings;
}

export const EditorialOverlay: React.FC<Props> = ({ slide, globalSettings }) => {
  const fontSize = slide.fontSize ?? globalSettings.fontSize ?? getAutoFontSize(slide.text, slide.fontMode);
  const font = getEffectiveFont(slide.text, slide.fontMode);
  const lines = slide.text.split('\n');

  const padding = {
    left: globalSettings.paddingLeft,
    right: globalSettings.paddingRight,
    top: globalSettings.paddingTop,
    bottom: globalSettings.paddingBottom,
  };

  const zoom = slide.imageZoom;
  const sizePct = zoom * 100;
  const posX = slide.imageX;
  const posY = slide.imageY;

  return (
    <div style={{ width: 1080, height: 1350, position: 'relative', overflow: 'hidden', backgroundColor: '#111' }}>
      {slide.image && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
          <img
            src={slide.image}
            alt=""
            style={{
              width: `${sizePct}%`, height: `${sizePct}%`,
              objectFit: 'cover',
              objectPosition: `${posX}% ${posY}%`,
              position: 'absolute',
              left: `${(100 - sizePct) * (posX / 100)}%`,
              top: `${(100 - sizePct) * (posY / 100)}%`,
            }}
          />
        </div>
      )}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: `rgba(0, 0, 0, ${slide.overlayOpacity})` }} />
      <div style={{ position: 'absolute', left: padding.left, right: padding.right, bottom: padding.bottom, top: padding.top, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 840 }}>
        <div style={{ fontFamily: getFontFamily(font), fontSize, lineHeight: getLineHeight(font), color: '#FFFFFF', textAlign: slide.textAlign, wordBreak: 'break-word' }}>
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
