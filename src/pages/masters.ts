// ============================================================================
// MASTERS PAGE — BeautyStudio
// Майстри салону: фільтри за спеціалізаціями, редакційні картки, запис
// ============================================================================

// ============================================================================
// Types & Data
// ============================================================================

type MasterCategory = 'face' | 'body' | 'massage' | 'nails' | 'all';

interface Master {
  id: string;
  name: string;
  specialization: string[];
  category: MasterCategory;
  description: string;
  experience: number;
  photo: string;
  popular: boolean;
  services: string[];
}

declare global {
  interface Window {
    app: import('../main').App;
  }
}

