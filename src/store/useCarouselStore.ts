import { create } from 'zustand';

export type TemplateType = 'editorial-overlay' | 'clean-statement';
export type FontMode = 'auto' | 'soyuz' | 'anonymous';
export type FitMode = 'cover' | 'contain';
export type AccentColor = '#15F4EE' | '#E17BF3' | string;

export interface SlideState {
  id: string;
  text: string;
  image: string | null;
  template: TemplateType;
  fontMode: FontMode;
  accentColor: AccentColor;
  overlayOpacity: number;
  visible: boolean;
  fitMode: FitMode;
  imageZoom: number;
  imageX: number;
  imageY: number;
  textAlign: 'left' | 'center' | 'right';
  fontSize: number | null;
}

export interface GlobalSettings {
  defaultTemplate: TemplateType;
  defaultAccentColor: AccentColor;
  overlayOpacity: number;
  paddingLeft: number;
  paddingRight: number;
  paddingTop: number;
  paddingBottom: number;
  fontSize: number | null;
  textAlign: 'left' | 'center' | 'right';
  fontMode: FontMode;
}

interface CarouselStore {
  slides: SlideState[];
  globalSettings: GlobalSettings;
  addSlide: () => void;
  removeSlide: (id: string) => void;
  updateSlide: (id: string, updates: Partial<SlideState>) => void;
  duplicateSlide: (id: string) => void;
  clearSlide: (id: string) => void;
  toggleSlideVisibility: (id: string) => void;
  moveSlide: (id: string, direction: 'up' | 'down') => void;
  updateGlobalSettings: (updates: Partial<GlobalSettings>) => void;
  applyGlobalToAll: () => void;
  resetProject: () => void;
  loadProject: (data: { slides: SlideState[]; globalSettings: GlobalSettings }) => void;
  importSlides: (slideData: Partial<SlideState>[]) => void;
}

let slideCounter = 0;

function createSlide(overrides?: Partial<SlideState>): SlideState {
  slideCounter++;
  return {
    id: `slide-${Date.now()}-${slideCounter}`,
    text: '',
    image: null,
    template: 'editorial-overlay',
    fontMode: 'auto',
    accentColor: '#15F4EE',
    overlayOpacity: 0.4,
    visible: true,
    fitMode: 'cover',
    imageZoom: 1,
    imageX: 50,
    imageY: 50,
    textAlign: 'left',
    fontSize: 96,
    ...overrides,
  };
}

const defaultGlobalSettings: GlobalSettings = {
  defaultTemplate: 'editorial-overlay',
  defaultAccentColor: '#15F4EE',
  overlayOpacity: 0.4,
  paddingLeft: 56,
  paddingRight: 56,
  paddingTop: 64,
  paddingBottom: 120,
  fontSize: 96,
  textAlign: 'left',
  fontMode: 'auto',
};

export const useCarouselStore = create<CarouselStore>((set, get) => ({
  slides: [createSlide()],
  globalSettings: { ...defaultGlobalSettings },

  addSlide: () => {
    const { slides, globalSettings } = get();
    if (slides.length >= 10) return;
    set({
      slides: [
        ...slides,
        createSlide({
          template: globalSettings.defaultTemplate,
          accentColor: globalSettings.defaultAccentColor,
          overlayOpacity: globalSettings.overlayOpacity,
          textAlign: globalSettings.textAlign,
          fontMode: globalSettings.fontMode,
          fontSize: globalSettings.fontSize,
        }),
      ],
    });
  },

  removeSlide: (id) => {
    const { slides } = get();
    if (slides.length <= 1) return;
    set({ slides: slides.filter((s) => s.id !== id) });
  },

  updateSlide: (id, updates) => {
    set({
      slides: get().slides.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    });
  },

  duplicateSlide: (id) => {
    const { slides } = get();
    if (slides.length >= 10) return;
    const idx = slides.findIndex((s) => s.id === id);
    if (idx === -1) return;
    const clone = createSlide({ ...slides[idx] });
    const newSlides = [...slides];
    newSlides.splice(idx + 1, 0, clone);
    set({ slides: newSlides });
  },

  clearSlide: (id) => {
    set({
      slides: get().slides.map((s) =>
        s.id === id
          ? { ...s, text: '', image: null, imageZoom: 1, imageX: 50, imageY: 50 }
          : s
      ),
    });
  },

  toggleSlideVisibility: (id) => {
    set({
      slides: get().slides.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    });
  },

  moveSlide: (id, direction) => {
    const slides = [...get().slides];
    const idx = slides.findIndex((s) => s.id === id);
    const target = direction === 'up' ? idx - 1 : idx + 1;
    if (target < 0 || target >= slides.length) return;
    [slides[idx], slides[target]] = [slides[target], slides[idx]];
    set({ slides });
  },

  updateGlobalSettings: (updates) => {
    set({ globalSettings: { ...get().globalSettings, ...updates } });
  },

  applyGlobalToAll: () => {
    const { globalSettings } = get();
    set({
      slides: get().slides.map((s) => ({
        ...s,
        template: globalSettings.defaultTemplate,
        accentColor: globalSettings.defaultAccentColor,
        overlayOpacity: globalSettings.overlayOpacity,
        textAlign: globalSettings.textAlign,
        fontMode: globalSettings.fontMode,
        fontSize: globalSettings.fontSize,
      })),
    });
  },

  resetProject: () => {
    slideCounter = 0;
    set({
      slides: [createSlide()],
      globalSettings: { ...defaultGlobalSettings },
    });
  },

  loadProject: (data) => {
    set({ slides: data.slides, globalSettings: data.globalSettings });
  },

  importSlides: (slideData) => {
    const { slides, globalSettings } = get();
    const count = Math.min(slideData.length, 10);
    const result: SlideState[] = [];

    for (let i = 0; i < count; i++) {
      if (i < slides.length) {
        // Merge into existing slide (keep what's already there)
        result.push({ ...slides[i], ...slideData[i] });
      } else {
        // Create new slide for extras
        result.push(createSlide({
          template: globalSettings.defaultTemplate,
          accentColor: globalSettings.defaultAccentColor,
          overlayOpacity: globalSettings.overlayOpacity,
          textAlign: globalSettings.textAlign,
          fontMode: globalSettings.fontMode,
          fontSize: globalSettings.fontSize,
          ...slideData[i],
        }));
      }
    }

    // Keep remaining existing slides beyond imported count
    for (let i = count; i < slides.length; i++) {
      result.push(slides[i]);
    }

    set({ slides: result });
  },
}));
