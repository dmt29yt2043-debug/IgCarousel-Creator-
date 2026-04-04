import { create } from 'zustand';
import { convertFiles } from '../utils/heicConvert';

export interface LibraryImage {
  id: string;
  dataUrl: string;
  name: string;
}

interface ImageLibraryStore {
  images: LibraryImage[];
  loading: boolean;
  addImages: (files: File[]) => void;
  removeImage: (id: string) => void;
  clearAll: () => void;
}

let imgCounter = 0;

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

export const useImageLibrary = create<ImageLibraryStore>((set, get) => ({
  images: [],
  loading: false,

  addImages: async (files: File[]) => {
    const imageFiles = files.filter((f) =>
      f.type.startsWith('image/') ||
      f.name.toLowerCase().endsWith('.heic') ||
      f.name.toLowerCase().endsWith('.heif')
    );
    if (imageFiles.length === 0) return;

    set({ loading: true });
    try {
      const converted = await convertFiles(imageFiles);
      const newImages: LibraryImage[] = [];
      for (const file of converted) {
        imgCounter++;
        const dataUrl = await fileToDataUrl(file);
        newImages.push({
          id: `img-${Date.now()}-${imgCounter}`,
          dataUrl,
          name: file.name,
        });
      }
      set({ images: [...get().images, ...newImages] });
    } finally {
      set({ loading: false });
    }
  },

  removeImage: (id) => {
    set({ images: get().images.filter((img) => img.id !== id) });
  },

  clearAll: () => {
    set({ images: [] });
  },
}));
