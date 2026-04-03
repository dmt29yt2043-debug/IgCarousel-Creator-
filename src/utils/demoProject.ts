import type { SlideState, GlobalSettings } from '../store/useCarouselStore';

const base = { image: null, visible: true, fitMode: 'cover' as const, imageZoom: 1, imageX: 50, imageY: 50, textAlign: 'left' as const, fontSize: null };

export const demoSlides: SlideState[] = [
  { ...base, id: 'demo-1', text: 'Будущее — это мир\n{purple:агентов} и {cyan:систем}', template: 'editorial-overlay', fontMode: 'soyuz', accentColor: '#15F4EE', overlayOpacity: 0.55 },
  { ...base, id: 'demo-2', text: 'AI не заменит тебя.\nТебя заменит тот,\nкто {cyan:умеет} с ним работать.', template: 'editorial-overlay', fontMode: 'auto', accentColor: '#15F4EE', overlayOpacity: 0.6 },
  { ...base, id: 'demo-3', text: 'Автоматизация — это не про лень.\nЭто про {purple:масштаб} и {cyan:скорость}.', template: 'clean-statement', fontMode: 'anonymous', accentColor: '#E17BF3', overlayOpacity: 0.55 },
];

export const demoGlobalSettings: GlobalSettings = {
  defaultTemplate: 'editorial-overlay', defaultAccentColor: '#15F4EE', overlayOpacity: 0.55,
  paddingLeft: 56, paddingRight: 56, paddingTop: 64, paddingBottom: 120,
  fontSize: null, textAlign: 'left', fontMode: 'auto',
};
