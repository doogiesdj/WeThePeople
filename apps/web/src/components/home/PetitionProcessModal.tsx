'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';

interface StepData {
  step: number;
  icon: string;
  title: string;
  description: string;
  gradient: string;
  cardBg: string;
}

const STEPS: StepData[] = [
  {
    step: 1,
    icon: '✍️',
    title: '청원 작성',
    description: '청원 내용을 작성하고 목표 서명 수와 마감 기한을 설정합니다.',
    gradient: 'from-violet-500 to-purple-600',
    cardBg: 'bg-violet-50 border-violet-100',
  },
  {
    step: 2,
    icon: '🏷️',
    title: '자동 분류',
    description: '온톨로지 기반 AI가 청원을 적절한 카테고리로 자동 분류합니다.',
    gradient: 'from-blue-500 to-indigo-600',
    cardBg: 'bg-blue-50 border-blue-100',
  },
  {
    step: 3,
    icon: '🔍',
    title: '운영자 검토',
    description: '운영자가 내용을 검토하고 가이드라인에 따라 공개 여부를 결정합니다.',
    gradient: 'from-amber-500 to-orange-500',
    cardBg: 'bg-amber-50 border-amber-100',
  },
  {
    step: 4,
    icon: '📢',
    title: '공개 & 서명',
    description: '승인된 청원이 공개되고 시민들이 서명으로 지지를 표명합니다.',
    gradient: 'from-emerald-500 to-teal-600',
    cardBg: 'bg-emerald-50 border-emerald-100',
  },
  {
    step: 5,
    icon: '💝',
    title: '후원 & 확산',
    description: '후원으로 더 강한 의지를 표명하고 SNS로 더 많은 참여를 이끕니다.',
    gradient: 'from-rose-500 to-pink-600',
    cardBg: 'bg-rose-50 border-rose-100',
  },
  {
    step: 6,
    icon: '🎯',
    title: '목표 달성',
    description: '서명 목표 달성 시 청원이 성공하고 실질적 변화를 만들어냅니다.',
    gradient: 'from-sky-500 to-blue-600',
    cardBg: 'bg-sky-50 border-sky-100',
  },
];

function StepCard({ step, icon, title, description, gradient, cardBg }: StepData) {
  return (
    <div className={`rounded-xl border p-4 ${cardBg} flex flex-col items-center text-center gap-2 h-full`}>
      <div
        className={`w-7 h-7 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xs font-bold shadow flex-shrink-0`}
      >
        {step}
      </div>
      <span className="text-2xl" aria-hidden="true">{icon}</span>
      <p className="font-bold text-gray-800 text-sm">{title}</p>
      <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}

function ArrowRight() {
  return (
    <svg
      className="flex-shrink-0 w-5 h-5 text-gray-300 self-center"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function FlowRow({ steps }: { steps: StepData[] }) {
  return (
    <div className="flex items-stretch gap-2">
      {steps.map((s, i) => (
        <Fragment key={s.step}>
          <div className="flex-1 min-w-0">
            <StepCard {...s} />
          </div>
          {i < steps.length - 1 && <ArrowRight />}
        </Fragment>
      ))}
    </div>
  );
}

export function PetitionProcessModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-8 py-3 border border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors"
      >
        청원 절차
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="petition-process-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <h2 id="petition-process-title" className="text-xl font-bold text-gray-900">
                  청원은 어떻게 진행되나요?
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none ml-4 flex-shrink-0 -mt-1"
                  aria-label="닫기"
                >
                  ×
                </button>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                청원 등록부터 목표 달성까지 6단계 프로세스입니다.
              </p>

              {/* Desktop: 2-row flow diagram */}
              <div className="hidden md:block space-y-4">
                <FlowRow steps={STEPS.slice(0, 3)} />

                <div className="flex items-center gap-3">
                  <div className="flex-1 border-t border-dashed border-gray-200" />
                  <span className="text-xs text-gray-300 flex-shrink-0" aria-hidden="true">
                    ↓ 계속
                  </span>
                  <div className="flex-1 border-t border-dashed border-gray-200" />
                </div>

                <FlowRow steps={STEPS.slice(3)} />
              </div>

              {/* Mobile: vertical list */}
              <div className="md:hidden space-y-2">
                {STEPS.map((s, i) => (
                  <div key={s.step}>
                    <div className={`flex gap-3 rounded-xl border p-3 ${s.cardBg}`}>
                      <div
                        className={`w-7 h-7 rounded-full bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white text-xs font-bold shadow flex-shrink-0 mt-0.5`}
                      >
                        {s.step}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span aria-hidden="true">{s.icon}</span>
                          <span className="font-bold text-gray-800 text-sm">{s.title}</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed">{s.description}</p>
                      </div>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className="flex justify-center py-1 text-gray-300 text-xs" aria-hidden="true">
                        ↓
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between gap-4">
                <p className="text-sm text-gray-500">지금 바로 청원을 시작해보세요!</p>
                <Link
                  href="/petitions/new"
                  onClick={() => setOpen(false)}
                  className="flex-shrink-0 px-5 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
                >
                  청원 시작하기 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
