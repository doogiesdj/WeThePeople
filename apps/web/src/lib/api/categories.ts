import { apiClient } from './client';

export interface CategoryItem {
  code: string;
  label: string;
  level: number;
  parentCode: string | null;
  sortOrder: number;
}

export function getCategories() {
  return apiClient.get<CategoryItem[]>('/categories');
}
