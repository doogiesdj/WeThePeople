'use client';

import { useEffect, useState } from 'react';
import { getCategories, type CategoryItem } from '@/lib/api/categories';

export function useCategories() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  return categories;
}
