

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  categoryId?: string; // Ajout pour le filtrage par ID de menu
  image: string;
  description: string;
}

export type Language = 'fr' | 'en';
export type Theme = 'light' | 'dark';
