'use client';

import Link from 'next/link';
import { usePetitions } from '@/hooks/usePetitions';
import type { PetitionListItem } from '@change/shared';

const CARD_THEMES = [
  { gradient: 'from-violet-600 via-purple-600 to-indigo-700', accent: '#c4b5fd', shape: 'circle' },
  { gradient: 'from-rose-500 via-pink-600 to-red-700', accent: '#fda4af', shape: 'wave' },
  { gradient: 'from-emerald-500 via-teal-600 to-cyan-700', accent: '#6ee7b7', shape: 'triangle' },
  { gradient: 'from-amber-500 via-orange-500 to-yellow-600', accent: '#fcd34d', shape: 'diamond' },
  { gradient: 'from-sky-500 via-blue-600 to-indigo-600', accent: '#93c5fd', shape: 'cross' },
];

const CATEGORY_ICONS: Record<string, string> = {
  env: '🌿', environment: '🌿', eco: '🌿',
  edu: '📚', education: '📚',
  health: '🏥', med: '🏥',
  econ: '💼', economy: '💼',
  gov: '⚖️', governance: '⚖️', politics: '⚖️',
  welfare: '🤝', social: '🤝',
  labor: '👷', work: '👷',
  housing: '🏘️', urban: '🏘️',
  culture: '🎭', art: '🎭',
  transport: '🚇', infra: '🚇',
};

function getIcon(categoryCode: string | null): string {
  if (!categoryCode) return '📢';
  const key = Object.keys(CATEGORY_ICONS).find((k) => categoryCode.toLowerCase().includes(k));
  return key ? CATEGORY_ICONS[key] : '📢';
}

function AbstractShape({ shape, color }: { shape: string; color: string }) {
  if (shape === 'circle')
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
        <circle cx="150" cy="60" r="80" fill={color} />
        <circle cx="30" cy="160" r="50" fill={color} />
      </svg>
    );
  if (shape === 'wave')
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
        <path d="M0,80 Q50,20 100,80 T200,80 L200,200 L0,200 Z" fill={color} />
        <path d="M0,120 Q50,60 100,120 T200,120 L200,200 L0,200 Z" fill={color} opacity="0.6" />
      </svg>
    );
  if (shape === 'triangle')
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
        <polygon points="100,10 190,180 10,180" fill={color} />
        <polygon points="160,0 200,80 120,80" fill={color} opacity="0.5" />
      </svg>
    );
  if (shape === 'diamond')
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
        <rect x="60" y="20" width="100" height="100" rx="4" transform="rotate(45 110 70)" fill={color} />
        <rect x="10" y="120" width="60" height="60" rx="4" transform="rotate(30 40 150)" fill={color} opacity="0.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
      <rect x="85" y="10" width="30" height="180" rx="6" fill={color} />
      <rect x="10" y="85" width="180" height="30" rx="6" fill={color} />
    </svg>
  );
}

function RankBadge({ rank, isPopular }: { rank: number; isPopular: boolean }) {
  if (isPopular) {
    const labels = ['', '인기 1위', '인기 2위', '인기 3위'];
    const colors = ['', 'bg-yellow-400 text-yellow-900', 'bg-gray-300 text-gray-800', 'bg-orange-400 text-orange-900'];
    return (
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${colors[rank]}`}>
        {labels[rank]}
      </span>
    );
  }
  return (
    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white/30 text-white">
      최신
    </span>
  );
}

function PetitionCard({
  petition,
  rank,
  isPopular,
  themeIndex,
}: {
  petition: PetitionListItem;
  rank: number;
  isPopular: boolean;
  themeIndex: number;
}) {
  const theme = CARD_THEMES[themeIndex % CARD_THEMES.length];
  const icon = getIcon(petition.primaryCategoryCode);

  return (
    <Link href={`/petitions/${petition.id}`} className="group flex-shrink-0 w-52 sm:w-auto">
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${theme.gradient} h-64 flex flex-col justify-between p-4 shadow-lg group-hover:scale-[1.03] group-hover:shadow-xl transition-all duration-300`}
      >
        <AbstractShape shape={theme.shape} color={theme.accent} />

        <div className="relative z-10 flex items-start justify-between">
          <RankBadge rank={rank} isPopular={isPopular} />
          <span className="text-3xl drop-shadow">{icon}</span>
        </div>

        <div className="relative z-10 space-y-2">
          <p className="text-white font-bold text-sm leading-snug line-clamp-3 drop-shadow-sm">
            {petition.title}
          </p>
          <div className="flex items-center gap-3 text-white/80 text-xs">
            <span>✍️ {petition.signatureCount.toLocaleString()}명</span>
            {petition.commentCount > 0 && <span>💬 {petition.commentCount}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}

function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-52 sm:w-auto">
      <div className="h-64 rounded-2xl bg-gray-200 animate-pulse" />
    </div>
  );
}

export function FeaturedPetitionsSection() {
  const { data: popularData, isLoading: loadingPopular } = usePetitions({
    sort: 'popular',
    pageSize: 3,
    status: 'published',
  });
  const { data: latestData, isLoading: loadingLatest } = usePetitions({
    sort: 'latest',
    pageSize: 5,
    status: 'published',
  });

  const isLoading = loadingPopular || loadingLatest;

  const popularPetitions = popularData?.items?.slice(0, 3) ?? [];
  const popularIds = new Set(popularPetitions.map((p: PetitionListItem) => p.id));
  const latestPetitions = (latestData?.items ?? []).filter((p: PetitionListItem) => !popularIds.has(p.id)).slice(0, 2);

  const hasContent = popularPetitions.length > 0 || latestPetitions.length > 0;

  if (!isLoading && !hasContent) return null;

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-900">지금 주목받는 청원</h2>
        <Link href="/petitions" className="text-sm text-primary-600 hover:text-primary-800 font-medium transition-colors">
          전체 보기 →
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-5 sm:overflow-visible scrollbar-none">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)
          : [
              ...popularPetitions.map((p: PetitionListItem, i: number) => (
                <PetitionCard key={p.id} petition={p} rank={i + 1} isPopular themeIndex={i} />
              )),
              ...latestPetitions.map((p: PetitionListItem, i: number) => (
                <PetitionCard key={p.id} petition={p} rank={i + 1} isPopular={false} themeIndex={i + 3} />
              )),
            ]}
      </div>
    </section>
  );
}
