'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';

type RecurringStep = 'select' | 'guide' | 'bank_signup' | 'card_signup' | 'done';

const PRESET_AMOUNTS = [5000, 10000, 30000, 50000];
const BILLING_DAYS = [5, 10, 15, 20, 25];
const BANKS = [
  '국민은행', '신한은행', '우리은행', 'IBK기업은행', 'NH농협은행',
  'KEB하나은행', 'SC제일은행', '카카오뱅크', '토스뱅크',
];

function mockSubscribe(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 1200));
}

interface Props {
  onBack: () => void;
  petitionId?: string;
}

export function RecurringDonationFlow({ onBack }: Props) {
  const [step, setStep] = useState<RecurringStep>('select');
  const [amount, setAmount] = useState(10000);
  const [isCustom, setIsCustom] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [signupMethod, setSignupMethod] = useState<'bank' | 'card'>('bank');
  const [bank, setBank] = useState(BANKS[0]);
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [billingDay, setBillingDay] = useState(10);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showBenefits, setShowBenefits] = useState(false);

  const subscribeMutation = useMutation({
    mutationFn: mockSubscribe,
    onSuccess: () => setStep('done'),
    onError: () => toast.error('신청 중 오류가 발생했습니다. 다시 시도해 주세요.'),
  });

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    return digits;
  };

  const BillingDayPicker = () => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">매월 출금일</label>
      <div className="flex gap-2 flex-wrap">
        {BILLING_DAYS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setBillingDay(d)}
            className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
              billingDay === d
                ? 'bg-rose-500 text-white border-rose-500'
                : 'border-gray-300 bg-white text-gray-700 hover:border-rose-300'
            }`}
          >
            {d}일
          </button>
        ))}
      </div>
    </div>
  );

  const BackButton = ({ to }: { to: RecurringStep | 'one_time' }) => (
    <button
      type="button"
      onClick={() => (to === 'one_time' ? onBack() : setStep(to))}
      className="text-sm text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1"
    >
      ← 뒤로
    </button>
  );

  const AmountBadge = () => (
    <div className="bg-white rounded-lg border border-gray-200 px-4 py-3 flex items-center justify-between">
      <span className="text-sm text-gray-600">월 후원금</span>
      <span className="text-base font-bold text-rose-600">{amount.toLocaleString()}원</span>
    </div>
  );

  if (step === 'done') {
    return (
      <div className="p-6 bg-rose-50 rounded-xl border border-rose-200 space-y-4">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-3xl">💝</div>
          <h3 className="text-lg font-bold text-rose-800">정기후원 신청 완료!</h3>
          <p className="text-sm text-rose-600">
            매달 <span className="font-bold">{amount.toLocaleString()}원</span>씩 자동으로 후원됩니다.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-rose-100 px-4 py-3 space-y-2 text-sm">
          {[
            { label: '월 후원금', value: `${amount.toLocaleString()}원` },
            { label: '결제 방법', value: signupMethod === 'bank' ? '계좌 자동이체' : '카드 자동결제' },
            { label: '출금일', value: `매월 ${billingDay}일` },
            { label: '첫 결제일', value: `다음달 ${billingDay}일` },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between">
              <span className="text-gray-500">{label}</span>
              <span className="font-semibold text-gray-900">{value}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 text-center">
          언제든지 마이페이지 → 후원 내역에서 정기후원을 해지하실 수 있습니다.
        </p>
      </div>
    );
  }

  if (step === 'card_signup') {
    const isReady =
      cardNumber.replace(/\s/g, '').length === 16 &&
      expiry.length >= 4 &&
      cvc.length >= 3 &&
      agreed;

    return (
      <form
        onSubmit={(e) => { e.preventDefault(); subscribeMutation.mutate(); }}
        className="space-y-4 p-6 bg-rose-50 rounded-xl"
      >
        <div className="flex items-center gap-3">
          <BackButton to="guide" />
          <h3 className="text-base font-semibold text-gray-900">카드 자동결제 신청</h3>
        </div>
        <AmountBadge />
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">카드 번호</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="0000 0000 0000 0000"
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 tracking-widest"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-600 mb-1">유효기간</label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="MM / YY"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-600 mb-1">CVC</label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="000"
                value={cvc}
                onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>
          <BillingDayPicker />
        </div>
        <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 accent-rose-500"
          />
          <span>
            정기결제 약관 및 개인정보 수집·이용에 동의합니다. 매월 {billingDay}일 자동으로{' '}
            {amount.toLocaleString()}원이 결제됩니다.
          </span>
        </label>
        <p className="text-xs text-gray-400">* 테스트 환경입니다. 실제 카드 정보를 입력하지 마세요.</p>
        <Button
          type="submit"
          disabled={!isReady || subscribeMutation.isPending}
          className="w-full !bg-rose-600 hover:!bg-rose-700"
        >
          {subscribeMutation.isPending ? '신청 중...' : '정기후원 신청하기'}
        </Button>
      </form>
    );
  }

  if (step === 'bank_signup') {
    const isReady =
      accountNumber.replace(/-/g, '').length >= 10 &&
      accountHolder.trim().length >= 2 &&
      agreed;

    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSignupMethod('bank');
          subscribeMutation.mutate();
        }}
        className="space-y-4 p-6 bg-rose-50 rounded-xl"
      >
        <div className="flex items-center gap-3">
          <BackButton to="guide" />
          <h3 className="text-base font-semibold text-gray-900">계좌 자동이체 신청</h3>
        </div>
        <AmountBadge />
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">은행 선택</label>
            <select
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white"
            >
              {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">계좌번호</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="숫자만 입력"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">예금주명</label>
            <input
              type="text"
              placeholder="본인 이름"
              value={accountHolder}
              onChange={(e) => setAccountHolder(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>
          <BillingDayPicker />
        </div>
        <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 accent-rose-500"
          />
          <span>
            자동이체 약관 및 개인정보 수집·이용에 동의합니다. 매월 {billingDay}일 {bank} 계좌에서{' '}
            {amount.toLocaleString()}원이 자동 이체됩니다.
          </span>
        </label>
        <p className="text-xs text-gray-400">* 테스트 환경입니다. 실제 계좌 정보를 입력하지 마세요.</p>
        <Button
          type="submit"
          disabled={!isReady || subscribeMutation.isPending}
          className="w-full !bg-rose-600 hover:!bg-rose-700"
        >
          {subscribeMutation.isPending ? '신청 중...' : '정기후원 신청하기'}
        </Button>
      </form>
    );
  }

  if (step === 'guide') {
    return (
      <div className="space-y-4 p-6 bg-rose-50 rounded-xl">
        <div className="flex items-center gap-3">
          <BackButton to="select" />
          <h3 className="text-base font-semibold text-gray-900">정기후원 절차 안내</h3>
        </div>
        <AmountBadge />

        {/* Process steps */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">신청 절차</p>
          {[
            { num: 1, title: '후원 금액 선택', desc: `월 ${amount.toLocaleString()}원 선택 완료`, done: true },
            { num: 2, title: '결제 방법 선택', desc: '계좌 자동이체 또는 카드 자동결제 중 선택', done: false },
            { num: 3, title: '정보 입력 및 동의', desc: '계좌·카드 정보 입력 후 약관 동의', done: false },
            { num: 4, title: '매월 자동 후원', desc: '지정한 날짜에 자동으로 후원됩니다', done: false },
          ].map((s) => (
            <div key={s.num} className="flex items-start gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${s.done ? 'bg-rose-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {s.done ? '✓' : s.num}
              </div>
              <div>
                <p className={`text-sm font-medium ${s.done ? 'text-rose-500 line-through decoration-rose-300' : 'text-gray-800'}`}>
                  {s.title}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm font-semibold text-gray-700">결제 방법을 선택해 주세요</p>

        <div className="space-y-2">
          {[
            {
              icon: '🏦',
              title: '계좌 자동이체',
              desc: '은행 계좌에서 매월 지정일에 자동 출금됩니다.',
              bullets: ['국민·신한·우리·하나 등 주요 은행 지원', '매월 5/10/15/20/25일 중 선택', '출금 3일 전 SMS 알림 발송'],
              to: 'bank_signup' as RecurringStep,
            },
            {
              icon: '💳',
              title: '카드 자동결제',
              desc: '등록한 신용·체크카드에서 매월 자동으로 결제됩니다.',
              bullets: ['국내 모든 신용·체크카드 사용 가능', '매월 5/10/15/20/25일 중 선택', '결제 완료 후 카카오톡 알림 발송'],
              to: 'card_signup' as RecurringStep,
            },
          ].map((m) => (
            <button
              key={m.title}
              type="button"
              onClick={() => setStep(m.to)}
              className="w-full flex items-start gap-4 px-4 py-4 rounded-xl border-2 border-gray-200 bg-white hover:border-rose-300 hover:bg-rose-50 text-left transition-colors group"
            >
              <span className="text-2xl mt-0.5">{m.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-rose-700">{m.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{m.desc}</p>
                <ul className="mt-2 space-y-0.5">
                  {m.bullets.map((b) => (
                    <li key={b} className="text-xs text-gray-400 flex items-center gap-1">
                      <span className="text-rose-300">•</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="text-gray-300 group-hover:text-rose-400 text-lg mt-1">→</span>
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 text-center">
          정기후원은 마이페이지에서 언제든지 해지하실 수 있습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-6 bg-rose-50 rounded-xl">
      <div className="flex items-center gap-3">
        <BackButton to="one_time" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-gray-900">정기후원 금액 선택</h3>
        <p className="text-xs text-gray-500 mt-1">매달 자동으로 후원됩니다. 언제든지 해지 가능합니다.</p>
      </div>

      <div className="bg-rose-100 border border-rose-200 rounded-xl px-4 py-3 flex items-center gap-3">
        <span className="text-2xl">💝</span>
        <div>
          <p className="text-sm font-semibold text-rose-800">정기후원 특별 혜택</p>
          <p className="text-xs text-rose-600 mt-0.5">
            정기후원자는 일회성 대비 <span className="font-bold">2.1배</span>의 변화 효과를 만듭니다.
          </p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {PRESET_AMOUNTS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => { setAmount(preset); setIsCustom(false); setCustomInput(''); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              !isCustom && amount === preset
                ? 'bg-rose-600 text-white border-rose-600'
                : 'border-gray-300 bg-white text-gray-700 hover:border-rose-400'
            }`}
          >
            월 {preset.toLocaleString()}원
          </button>
        ))}
        <button
          type="button"
          onClick={() => { setIsCustom(true); setCustomInput(String(amount)); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            isCustom
              ? 'bg-rose-600 text-white border-rose-600'
              : 'border-gray-300 bg-white text-gray-700 hover:border-rose-400'
          }`}
        >
          직접입력
        </button>
      </div>

      {isCustom && (
        <div className="relative">
          <input
            type="number"
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              const val = Number(e.target.value);
              if (val >= 1000) setAmount(val);
            }}
            min={1000}
            step={1000}
            placeholder="금액 입력 (최소 1,000원)"
            autoFocus
            className="w-full px-3 py-2 pr-16 border border-rose-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">원/월</span>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowBenefits(true)}
          className="flex-shrink-0 px-3 py-2 rounded-lg border border-rose-300 text-rose-600 text-sm font-medium hover:bg-rose-50 transition-colors"
        >
          정기후원자 예우
        </button>
        <Button
          type="button"
          onClick={() => setStep('guide')}
          disabled={amount < 1000}
          className="flex-1 !bg-rose-600 hover:!bg-rose-700"
        >
          월 {amount.toLocaleString()}원으로 시작하기 →
        </Button>
      </div>

      {showBenefits && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowBenefits(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-gray-900">정기후원자 예우 안내</h4>
              <button
                type="button"
                onClick={() => setShowBenefits(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
                aria-label="닫기"
              >
                ×
              </button>
            </div>
            <p className="text-xs text-gray-500">
              꾸준한 정기후원에 감사드리며, 다음과 같은 특별 예우를 제공합니다.
            </p>
            <ul className="space-y-3">
              {[
                { icon: '🎗️', title: '정기후원자 전용 배지', desc: '프로필과 댓글에 정기후원자 배지가 표시됩니다.' },
                { icon: '🏅', title: '연간 감사 인증서 발급', desc: '매년 연말 정기후원 활동 인증서를 발급해 드립니다.' },
                { icon: '🔔', title: '청원 결과 우선 알림', desc: '후원 중인 청원의 주요 진행 상황을 가장 먼저 알려드립니다.' },
                { icon: '📋', title: '후원자 명단 영구 등재', desc: '청원 달성 시 후원자 명단에 영구 기록됩니다.' },
                { icon: '📰', title: '정기후원자 전용 뉴스레터', desc: '플랫폼 운영 현황과 임팩트 리포트를 매월 받아보세요.' },
                { icon: '💌', title: '해지 시 특별 감사 메시지', desc: '언제든 해지 가능하며, 해지 시 진심 어린 감사 메시지를 드립니다.' },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="text-xl leading-tight">{item.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{item.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setShowBenefits(false)}
              className="w-full mt-2 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
