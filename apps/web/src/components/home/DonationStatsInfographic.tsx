'use client';

import { useEffect, useState } from 'react';

const ONE_TIME_AMOUNT = 8_466_000;
const RECURRING_AMOUNT = 3_984_000;
const TOTAL_AMOUNT = ONE_TIME_AMOUNT + RECURRING_AMOUNT;
const ONE_TIME_COUNT = 849;
const RECURRING_COUNT = 398;
const TOTAL_COUNT = ONE_TIME_COUNT + RECURRING_COUNT;
const ONE_TIME_PCT = Math.round((ONE_TIME_AMOUNT / TOTAL_AMOUNT) * 100);
const RECURRING_PCT = 100 - ONE_TIME_PCT;

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const pct = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setValue(Math.round(eased * target));
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

function DonutChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const angle = mounted ? ONE_TIME_PCT * 3.6 : 0;
  const style = {
    background: `conic-gradient(#6366f1 0deg ${angle}deg, #f43f5e ${angle}deg 360deg)`,
    transition: 'background 1s ease',
  };

  return (
    <div className="relative flex items-center justify-center">
      <div
        className="w-36 h-36 rounded-full"
        style={style}
        role="img"
        aria-label={`일회성 후원 ${ONE_TIME_PCT}%, 정기 후원 ${RECURRING_PCT}%`}
      />
      <div className="absolute w-20 h-20 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
        <span className="text-xs text-gray-400 leading-tight">총 후원금</span>
        <span className="text-xs font-bold text-gray-800 leading-tight">
          {(TOTAL_AMOUNT / 10000).toFixed(0)}만원
        </span>
      </div>
    </div>
  );
}

interface Props {
  onOpenRecurring?: () => void;
}

export function DonationStatsInfographic({ onOpenRecurring }: Props) {
  const totalAmt = useCountUp(TOTAL_AMOUNT);
  const totalCount = useCountUp(TOTAL_COUNT);
  const oneTimeAmt = useCountUp(ONE_TIME_AMOUNT);
  const recurringAmt = useCountUp(RECURRING_AMOUNT);

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-50 via-white to-rose-50 rounded-xl border border-gray-100 shadow-sm h-full flex flex-col gap-5">
      <div>
        <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">Live Stats</p>
        <h3 className="text-lg font-bold text-gray-900">지금까지의 후원 현황</h3>
        <p className="text-xs text-gray-400 mt-0.5">일회성 · 정기 후원 방법별 집계</p>
      </div>

      {/* Big numbers */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
          <p className="text-xs text-gray-400 mb-0.5">누적 후원금</p>
          <p className="text-xl font-extrabold text-gray-900 tabular-nums">
            {totalAmt.toLocaleString()}
            <span className="text-sm font-medium text-gray-500 ml-0.5">원</span>
          </p>
        </div>
        <div className="bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
          <p className="text-xs text-gray-400 mb-0.5">누적 후원자</p>
          <p className="text-xl font-extrabold text-gray-900 tabular-nums">
            {totalCount.toLocaleString()}
            <span className="text-sm font-medium text-gray-500 ml-0.5">명</span>
          </p>
        </div>
      </div>

      {/* Donut + legend */}
      <div className="flex items-center gap-5">
        <DonutChart />
        <div className="flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-indigo-500 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-700">일회성 후원</p>
              <p className="text-xs text-gray-400">{ONE_TIME_PCT}% 비중</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-700">정기 후원</p>
              <p className="text-xs text-gray-400">{RECURRING_PCT}% 비중</p>
            </div>
          </div>
          <div className="pt-1 border-t border-gray-100">
            <p className="text-xs text-gray-400 leading-relaxed">
              정기 후원자 1명 =<br />
              <span className="text-rose-500 font-semibold">일회성 2.1명</span> 효과
            </p>
          </div>
        </div>
      </div>

      {/* Method cards */}
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-base">💳</span>
            <span className="text-xs font-semibold text-indigo-700">일회성</span>
          </div>
          <p className="text-sm font-bold text-indigo-900 tabular-nums">
            {oneTimeAmt.toLocaleString()}
            <span className="text-xs font-normal text-indigo-500 ml-0.5">원</span>
          </p>
          <p className="text-xs text-indigo-400 mt-0.5">{ONE_TIME_COUNT.toLocaleString()}명 참여</p>
          <div className="mt-2 w-full bg-indigo-100 rounded-full h-1.5">
            <div
              className="bg-indigo-500 h-1.5 rounded-full transition-all duration-1000"
              style={{ width: `${ONE_TIME_PCT}%` }}
            />
          </div>
        </div>

        <div className="bg-rose-50 border border-rose-100 rounded-xl px-4 py-3">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-base">💝</span>
            <span className="text-xs font-semibold text-rose-700">정기</span>
          </div>
          <p className="text-sm font-bold text-rose-900 tabular-nums">
            {recurringAmt.toLocaleString()}
            <span className="text-xs font-normal text-rose-500 ml-0.5">원</span>
          </p>
          <p className="text-xs text-rose-400 mt-0.5">{RECURRING_COUNT.toLocaleString()}명 참여</p>
          <div className="mt-2 w-full bg-rose-100 rounded-full h-1.5">
            <div
              className="bg-rose-500 h-1.5 rounded-full transition-all duration-1000"
              style={{ width: `${RECURRING_PCT}%` }}
            />
          </div>
        </div>
      </div>

      {/* Recurring CTA */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-xl px-4 py-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-base">
          💝
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-rose-700">정기후원 신청 가능</p>
          <p className="text-xs text-rose-400 leading-snug mt-0.5">계좌이체 · 카드 자동결제 지원</p>
        </div>
        <button
          type="button"
          onClick={onOpenRecurring}
          className="flex-shrink-0 inline-flex items-center gap-0.5 text-xs font-medium text-rose-600 bg-rose-100 rounded-full px-2 py-0.5 hover:bg-rose-200 transition-colors cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
          신규
        </button>
      </div>
    </div>
  );
}
