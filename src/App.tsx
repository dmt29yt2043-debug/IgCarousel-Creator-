import { useRef, useCallback, useEffect } from 'react';
import { useCarouselStore } from './store/useCarouselStore';
import { SlideCard } from './components/SlideCard';
import { GlobalSettings } from './components/GlobalSettings';
import { CarouselPreview } from './components/CarouselPreview';
import { exportAllSlides } from './utils/exportPng';
import { demoSlides, demoGlobalSettings } from './utils/demoProject';
import { saveAs } from 'file-saver';
import './App.css';

const AUTOSAVE_KEY = 'carousel-builder-autosave';

function App() {
  const {
    slides,
    globalSettings,
    addSlide,
    updateSlide,
    duplicateSlide,
    clearSlide,
    removeSlide,
    toggleSlideVisibility,
    moveSlide,
    updateGlobalSettings,
    applyGlobalToAll,
    resetProject,
    loadProject,
    importSlides,
  } = useCarouselStore();

  const previewRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Autosave
  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ slides, globalSettings }));
    }, 500);
    return () => clearTimeout(timeout);
  }, [slides, globalSettings]);

  // Load from autosave on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTOSAVE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.slides?.length) {
          loadProject(data);
        }
      }
    } catch {
      // ignore
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleExportAll = useCallback(async () => {
    const visibleSlides = slides.filter((s) => s.visible);
    const elements: HTMLDivElement[] = [];
    for (const s of visibleSlides) {
      const el = previewRefs.current.get(s.id);
      if (el) elements.push(el);
    }
    if (elements.length > 0) {
      await exportAllSlides(elements);
    }
  }, [slides]);

  const handleExportJSON = useCallback(() => {
    const data = JSON.stringify({ slides, globalSettings }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    saveAs(blob, 'carousel-project.json');
  }, [slides, globalSettings]);

  const handleImportJSON = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result as string);
          if (data.slides) {
            loadProject(data);
          }
        } catch {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, [loadProject]);

  const handleLoadDemo = useCallback(() => {
    loadProject({ slides: demoSlides, globalSettings: demoGlobalSettings });
  }, [loadProject]);

  const handleReset = useCallback(() => {
    if (confirm('Reset project? All data will be lost.')) {
      resetProject();
      localStorage.removeItem(AUTOSAVE_KEY);
    }
  }, [resetProject]);

  const handleAutoAssignImages = useCallback((dataUrls: string[]) => {
    const count = Math.min(dataUrls.length, 10);
    const newSlides = dataUrls.slice(0, count).map((url) => ({
      image: url,
    }));
    importSlides(newSlides);
  }, [importSlides]);

  const registerRef = useCallback((slideId: string) => {
    return (el: HTMLDivElement | null) => {
      if (el) {
        previewRefs.current.set(slideId, el);
      } else {
        previewRefs.current.delete(slideId);
      }
    };
  }, []);

  return (
    <div className="app">
      <GlobalSettings
        settings={globalSettings}
        onUpdate={(updates) => {
          updateGlobalSettings(updates);
          if (updates.overlayOpacity !== undefined) {
            slides.forEach((s) => updateSlide(s.id, { overlayOpacity: updates.overlayOpacity! }));
          }
        }}
        onApplyToAll={applyGlobalToAll}
        onExportAll={handleExportAll}
        onReset={handleReset}
        onLoadDemo={handleLoadDemo}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
        onImportContent={importSlides}
        onAutoAssignImages={handleAutoAssignImages}
        slideCount={slides.length}
        onAddSlide={addSlide}
      />
      <div className="slides-container">
        <CarouselPreview slides={slides} globalSettings={globalSettings} onExportAll={handleExportAll} />
        <div className="slides-scroll">
          {slides.map((slide, index) => (
            <SlideCard
              key={slide.id}
              slide={slide}
              index={index}
              totalSlides={slides.length}
              globalSettings={globalSettings}
              onUpdate={(updates) => updateSlide(slide.id, updates)}
              onDuplicate={() => duplicateSlide(slide.id)}
              onClear={() => clearSlide(slide.id)}
              onRemove={() => removeSlide(slide.id)}
              onToggleVisibility={() => toggleSlideVisibility(slide.id)}
              onMove={(dir) => moveSlide(slide.id, dir)}
              registerRef={registerRef(slide.id)}
            />
          ))}
          {slides.length < 10 && (
            <button className="add-slide-btn" onClick={addSlide}>
              + Add Slide
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
