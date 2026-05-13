'use client';

import { useState } from 'react';

type Partner = {
  id: number;
  name: string;
  category: string;
  color: string;
  bg: string;
  abbr: string;
  type: 'org' | 'company';
};

const ORGS: Partner[] = [
  // 진보·시민 계열
  { id: 1,  name: '참여연대',         category: '시민단체', color: '#1d4ed8', bg: '#eff6ff', abbr: '참여',   type: 'org' },
  { id: 2,  name: '경실련',           category: '시민단체', color: '#15803d', bg: '#f0fdf4', abbr: '경실련', type: 'org' },
  { id: 3,  name: '녹색연합',         category: '환경단체', color: '#16a34a', bg: '#f0fdf4', abbr: '녹색',   type: 'org' },
  { id: 4,  name: '민주주의재단',     category: '재단',     color: '#7c3aed', bg: '#f5f3ff', abbr: '민주',   type: 'org' },
  { id: 5,  name: '희망제작소',       category: '싱크탱크', color: '#0e7490', bg: '#ecfeff', abbr: '희망',   type: 'org' },
  { id: 6,  name: '아름다운재단',     category: '재단',     color: '#c2410c', bg: '#fff7ed', abbr: '아름',   type: 'org' },
  { id: 7,  name: '한국YMCA',         category: '시민단체', color: '#b45309', bg: '#fffbeb', abbr: 'YMCA',   type: 'org' },
  // 보수·중도 계열
  { id: 8,  name: '자유기업원',       category: '싱크탱크', color: '#b91c1c', bg: '#fef2f2', abbr: '자유',   type: 'org' },
  { id: 9,  name: '바른사회시민회의', category: '시민단체', color: '#c2410c', bg: '#fff7ed', abbr: '바른',   type: 'org' },
  { id: 10, name: '한국자유총연맹',   category: '시민단체', color: '#991b1b', bg: '#fef2f2', abbr: '자총련', type: 'org' },
  { id: 11, name: '재향군인회',       category: '시민단체', color: '#7f1d1d', bg: '#fef2f2', abbr: '향군',   type: 'org' },
  { id: 12, name: '한국교총',         category: '직능단체', color: '#92400e', bg: '#fffbeb', abbr: '교총',   type: 'org' },
  { id: 13, name: '대한상공회의소',   category: '경제단체', color: '#1e40af', bg: '#eff6ff', abbr: '상의',   type: 'org' },
];

const COMPANIES: Partner[] = [
  { id: 21, name: '카카오',     category: 'IT·플랫폼', color: '#854d0e', bg: '#fefce8', abbr: 'Kakao', type: 'company' },
  { id: 22, name: '네이버',     category: 'IT·검색',   color: '#15803d', bg: '#f0fdf4', abbr: 'NAVER', type: 'company' },
  { id: 23, name: 'SK텔레콤',   category: '통신',      color: '#c2410c', bg: '#fff7ed', abbr: 'SKT',   type: 'company' },
  { id: 24, name: 'KT',         category: '통신',      color: '#1d4ed8', bg: '#eff6ff', abbr: 'KT',    type: 'company' },
  { id: 25, name: '삼성전자',   category: '전자·반도체', color: '#0f172a', bg: '#f8fafc', abbr: 'SAMS', type: 'company' },
  { id: 26, name: '현대자동차', category: '자동차',    color: '#1e3a5f', bg: '#f0f4ff', abbr: 'HMC',   type: 'company' },
  { id: 27, name: 'KB국민은행', category: '금융',      color: '#854d0e', bg: '#fefce8', abbr: 'KB',    type: 'company' },
  { id: 28, name: '신한은행',   category: '금융',      color: '#1d4ed8', bg: '#eff6ff', abbr: '신한',  type: 'company' },
  { id: 29, name: 'CJ제일제당', category: '식품·문화', color: '#be123c', bg: '#fff1f2', abbr: 'CJ',    type: 'company' },
  { id: 30, name: '롯데',       category: '유통·소비', color: '#c2410c', bg: '#fff7ed', abbr: 'LOTTE', type: 'company' },
];

function PartnerCard({ partner, hovered, onEnter, onLeave }: {
  partner: Partner;
  hovered: number | null;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-white px-2 py-3 shadow-sm transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 cursor-default"
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-[10px] leading-none flex-shrink-0"
        style={{ backgroundColor: partner.bg, color: partner.color }}
      >
        {partner.abbr}
      </div>
      <p className="text-[10px] font-semibold text-gray-700 text-center leading-tight line-clamp-2 w-full">
        {partner.name}
      </p>
      <p className="text-[9px] text-gray-400 leading-none">{partner.category}</p>

      {hovered === partner.id && (
        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] bg-gray-800 text-white px-1.5 py-0.5 rounded-full whitespace-nowrap pointer-events-none z-10">
          {partner.type === 'company' ? '후원기업' : '파트너'}
        </span>
      )}
    </div>
  );
}

export function PartnersSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="mb-20">
      <div className="text-center mb-7">
        <p className="text-xs font-semibold text-primary-500 uppercase tracking-widest mb-1">Partners & Supporters</p>
        <h2 className="text-xl font-bold text-gray-900 mb-1">함께하는 기관 · 기업</h2>
        <p className="text-gray-400 text-xs max-w-lg mx-auto">
          진보·보수를 아우른 시민사회단체와 국내 주요 기업이 ChangeNext와 함께합니다.
        </p>
      </div>

      {/* 기관·단체 */}
      <div className="mb-4">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2 pl-0.5">기관 · 단체</p>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2">
          {ORGS.map((p) => (
            <PartnerCard
              key={p.id}
              partner={p}
              hovered={hovered}
              onEnter={() => setHovered(p.id)}
              onLeave={() => setHovered(null)}
            />
          ))}
        </div>
      </div>

      {/* 기업 스폰서 */}
      <div>
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2 pl-0.5">기업 스폰서</p>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2">
          {COMPANIES.map((p) => (
            <PartnerCard
              key={p.id}
              partner={p}
              hovered={hovered}
              onEnter={() => setHovered(p.id)}
              onLeave={() => setHovered(null)}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
        <span className="w-10 h-px bg-gray-200" />
        <span>파트너십 문의</span>
        <a href="mailto:partners@changenext.kr" className="text-primary-600 hover:underline font-medium">
          partners@changenext.kr
        </a>
        <span className="w-10 h-px bg-gray-200" />
      </div>
    </section>
  );
}
