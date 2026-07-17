/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'sorvetes' | 'acais' | 'shakes' | 'picoles' | 'sobremesas' | 'coberturas';
  image: string;
  tags?: string[];
  isPremium?: boolean;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'ambientes' | 'produtos' | 'detalhes';
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
  link: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
