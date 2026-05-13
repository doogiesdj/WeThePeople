'use client';

import { useMemo } from 'react';
import type { CategoryItem } from '@/lib/api/categories';

type SortOption = 'latest' | 'popular';

// L1 codes that are operational/internal — hidden from public filter UI
const HIDDEN_L1 = new Set(['MIX', 'UNC', 'REV']);

export const DOMESTIC_FILTER_REGIONS = [
  { code: 'SEOUL', label: '서울' },
  { code: 'BUSAN', label: '부산' },
  { code: 'DAEGU', label: '대구' },
  { code: 'INCHEON', label: '인천' },
  { code: 'GWANGJU', label: '광주' },
  { code: 'DAEJEON', label: '대전' },
  { code: 'ULSAN', label: '울산' },
  { code: 'SEJONG', label: '세종' },
  { code: 'GYEONGGI', label: '경기' },
  { code: 'GANGWON', label: '강원' },
  { code: 'CHUNGBUK', label: '충북' },
  { code: 'CHUNGNAM', label: '충남' },
  { code: 'JEONBUK', label: '전북' },
  { code: 'JEONNAM', label: '전남' },
  { code: 'GYEONGBUK', label: '경북' },
  { code: 'GYEONGNAM', label: '경남' },
  { code: 'JEJU', label: '제주' },
];

export const OVERSEAS_FILTER_REGIONS = [
  { code: 'NORTH_AMERICA', label: '북아메리카' },
  { code: 'SOUTH_AMERICA', label: '남아메리카' },
  { code: 'FAR_EAST_ASIA', label: '극동아시아' },
  { code: 'SOUTHEAST_ASIA', label: '동남아시아' },
  { code: 'SOUTHWEST_ASIA', label: '서남아시아' },
  { code: 'CENTRAL_ASIA', label: '중앙아시아' },
  { code: 'MIDDLE_EAST', label: '중동' },
  { code: 'NORTH_EUROPE', label: '북유럽' },
  { code: 'WEST_EUROPE', label: '서유럽' },
  { code: 'EAST_EUROPE', label: '동유럽' },
  { code: 'EURASIA', label: '유라시아' },
  { code: 'AFRICA', label: '아프리카' },
  { code: 'OCEANIA', label: '오세아니아' },
];

export const REGIONS = [...DOMESTIC_FILTER_REGIONS, ...OVERSEAS_FILTER_REGIONS];

const PAGE_SIZE_OPTIONS = [
  { value: 3, label: '3개' },
  { value: 5, label: '5개' },
  { value: 10, label: '10개' },
  { value: 0, label: '모두' },
];

interface Props {
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  categoryCode?: string;
  onCategoryChange: (code: string | undefined) => void;
  regionCode?: string;
  onRegionChange: (code: string | undefined) => void;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  onResetFilters?: () => void;
  categories: CategoryItem[];
}

export function PetitionFilters({
  sort,
  onSortChange,
  categoryCode,
  onCategoryChange,
  regionCode,
  onRegionChange,
  pageSize,
  onPageSizeChange,
  onResetFilters,
  categories,
}: Props) {
  const l1Categories = useMemo(
    () => categories.filter((c) => c.level === 1 && !HIDDEN_L1.has(c.code)),
    [categories],
  );

  // Derive which L1 is "expanded" from the active categoryCode
  const expandedL1Code = useMemo(() => {
    if (!categoryCode) return undefined;
    const cat = categories.find((c) => c.code === categoryCode);
    if (!cat) return undefined;
    if (cat.level === 1) return cat.code;
    if (cat.level === 2) return cat.parentCode ?? undefined;
    if (cat.level === 3) {
      const parent = categories.find((c) => c.code === cat.parentCode);
      return parent?.parentCode ?? undefined;
    }
    return undefined;
  }, [categoryCode, categories]);

  // Derive which L2 is "expanded" (to show L3 row)
  const expandedL2Code = useMemo(() => {
    if (!categoryCode) return undefined;
    const cat = categories.find((c) => c.code === categoryCode);
    if (!cat) return undefined;
    if (cat.level === 2) return cat.code;
    if (cat.level === 3) return cat.parentCode ?? undefined;
    return undefined;
  }, [categoryCode, categories]);

  const l2Categories = useMemo(
    () =>
      expandedL1Code
        ? categories.filter((c) => c.level === 2 && c.parentCode === expandedL1Code)
        : [],
    [expandedL1Code, categories],
  );

  const l3Categories = useMemo(
    () =>
      expandedL2Code
        ? categories.filter((c) => c.level === 3 && c.parentCode === expandedL2Code)
        : [],
    [expandedL2Code, categories],
  );

  function getCategoryPath(code: string): string {
    const cat = categories.find((c) => c.code === code);
    if (!cat) return code;
    if (cat.level === 1) return cat.label;
    if (cat.level === 2) {
      const parent = categories.find((c) => c.code === cat.parentCode);
      return parent ? `${parent.label} > ${cat.label}` : cat.label;
    }
    if (cat.level === 3) {
      const l2 = categories.find((c) => c.code === cat.parentCode);
      const l1 = l2 ? categories.find((c) => c.code === l2.parentCode) : undefined;
      return [l1?.label, l2?.label, cat.label].filter(Boolean).join(' > ');
    }
    return code;
  }

  function isL1Active(code: string) {
    return !!categoryCode && (categoryCode === code || categoryCode.startsWith(code + '_'));
  }

  function isL2Active(code: string) {
    return !!categoryCode && (categoryCode === code || categoryCode.startsWith(code + '_'));
  }

  const hasActiveFilters = !!(categoryCode || regionCode);

  return (
    <div className="space-y-2">
      {/* L1 category pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange(undefined)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${
            !categoryCode
              ? 'bg-primary-600 text-white border-primary-600'
              : 'border-gray-300 text-gray-600 hover:border-primary-400 hover:text-primary-600'
          }`}
        >
          전체
        </button>
        {l1Categories.map((cat) => (
          <button
            key={cat.code}
            onClick={() =>
              onCategoryChange(categoryCode === cat.code ? undefined : cat.code)
            }
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              isL1Active(cat.code)
                ? 'bg-primary-600 text-white border-primary-600'
                : 'border-gray-300 text-gray-600 hover:border-primary-400 hover:text-primary-600'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* L2 subcategory pills */}
      {l2Categories.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pl-3 border-l-2 border-primary-200">
          {l2Categories.map((cat) => (
            <button
              key={cat.code}
              onClick={() =>
                onCategoryChange(categoryCode === cat.code ? expandedL1Code : cat.code)
              }
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors border ${
                isL2Active(cat.code)
                  ? 'bg-primary-100 text-primary-700 border-primary-300'
                  : 'border-gray-200 text-gray-500 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* L3 subcategory pills */}
      {l3Categories.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pl-8 border-l-2 border-primary-100">
          {l3Categories.map((cat) => (
            <button
              key={cat.code}
              onClick={() =>
                onCategoryChange(categoryCode === cat.code ? expandedL2Code : cat.code)
              }
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors border ${
                categoryCode === cat.code
                  ? 'bg-primary-50 text-primary-600 border-primary-200'
                  : 'border-gray-200 text-gray-400 hover:border-primary-200 hover:text-primary-500'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Sort + Region row */}
      <div className="flex items-center gap-3 flex-wrap pt-1">
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          <button
            onClick={() => onSortChange('latest')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              sort === 'latest'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            최신순
          </button>
          <button
            onClick={() => onSortChange('popular')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              sort === 'popular'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            인기순
          </button>
        </div>

        <select
          value={regionCode ?? ''}
          onChange={(e) => onRegionChange(e.target.value || undefined)}
          className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">전국</option>
          <optgroup label="국내">
            {DOMESTIC_FILTER_REGIONS.map((r) => (
              <option key={r.code} value={r.code}>{r.label}</option>
            ))}
          </optgroup>
          <optgroup label="해외">
            {OVERSEAS_FILTER_REGIONS.map((r) => (
              <option key={r.code} value={r.code}>{r.label}</option>
            ))}
          </optgroup>
        </select>

        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500 whitespace-nowrap">표시 개수</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-gray-400">적용된 필터:</span>
          {categoryCode && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary-50 text-primary-700 border border-primary-200">
              {getCategoryPath(categoryCode)}
              <button
                type="button"
                onClick={() => onCategoryChange(undefined)}
                className="ml-0.5 hover:text-primary-900 font-bold leading-none"
                aria-label="카테고리 필터 해제"
              >
                ×
              </button>
            </span>
          )}
          {regionCode && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {REGIONS.find((r) => r.code === regionCode)?.label ?? regionCode}
              <button
                type="button"
                onClick={() => onRegionChange(undefined)}
                className="ml-0.5 hover:text-blue-900 font-bold leading-none"
                aria-label="지역 필터 해제"
              >
                ×
              </button>
            </span>
          )}
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-gray-400 hover:text-gray-600 underline underline-offset-2"
            >
              모두 초기화
            </button>
          )}
        </div>
      )}
    </div>
  );
}
