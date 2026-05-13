'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getPetitions } from '@/lib/api/petitions';
import { adminApi } from '@/lib/api/admin';

const STATUS_OPTIONS = [
  { value: '', label: '전체 (공개 상태)' },
  { value: 'published', label: '공개' },
  { value: 'review', label: '검토 중' },
  { value: 'rejected', label: '반려' },
  { value: 'closed', label: '마감' },
  { value: 'achieved', label: '달성' },
];

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  published: { label: '공개', className: 'bg-green-100 text-green-700' },
  review: { label: '검토 중', className: 'bg-yellow-100 text-yellow-700' },
  rejected: { label: '반려', className: 'bg-red-100 text-red-700' },
  closed: { label: '마감', className: 'bg-gray-100 text-gray-600' },
  achieved: { label: '달성', className: 'bg-blue-100 text-blue-700' },
};

function TargetCell({ petitionId, currentTarget }: { petitionId: string; currentTarget: number | null }) {
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState(String(currentTarget ?? 5000));
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (value: number) => adminApi.updatePetitionTarget(petitionId, value),
    onSuccess: () => {
      toast.success('목표 서명 수가 업데이트되었습니다.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'petitions'] });
      setEditing(false);
    },
    onError: (err: Error) => {
      toast.error(err.message || '업데이트 중 오류가 발생했습니다.');
    },
  });

  const handleSave = () => {
    const parsed = parseInt(inputValue, 10);
    if (!parsed || parsed < 1) {
      toast.error('1 이상의 숫자를 입력해주세요.');
      return;
    }
    mutation.mutate(parsed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') setEditing(false);
  };

  if (editing) {
    return (
      <div className="flex items-center gap-1">
        <input
          type="number"
          min={1}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="w-24 border border-primary-400 rounded px-1.5 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
        <button
          onClick={handleSave}
          disabled={mutation.isPending}
          className="px-2 py-0.5 text-xs bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50"
        >
          저장
        </button>
        <button
          onClick={() => setEditing(false)}
          className="px-2 py-0.5 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
        >
          취소
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end gap-1.5 group">
      <span className="tabular-nums">{(currentTarget ?? 5000).toLocaleString()}</span>
      <button
        onClick={() => {
          setInputValue(String(currentTarget ?? 5000));
          setEditing(true);
        }}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-gray-200"
        title="목표 서명 수 수정"
      >
        <svg className="w-3.5 h-3.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H8v-2.414a2 2 0 01.586-1.414z" />
        </svg>
      </button>
    </div>
  );
}

function DonationTargetCell({ petitionId, currentTarget }: { petitionId: string; currentTarget: number | null }) {
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState(String(currentTarget ?? 0));
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (value: number) => adminApi.updatePetitionDonationTarget(petitionId, value),
    onSuccess: () => {
      toast.success('목표 후원금이 업데이트되었습니다.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'petitions'] });
      setEditing(false);
    },
    onError: (err: Error) => {
      toast.error(err.message || '업데이트 중 오류가 발생했습니다.');
    },
  });

  const handleSave = () => {
    const parsed = parseInt(inputValue, 10);
    if (isNaN(parsed) || parsed < 0) {
      toast.error('0 이상의 숫자를 입력해주세요.');
      return;
    }
    mutation.mutate(parsed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') setEditing(false);
  };

  if (editing) {
    return (
      <div className="flex items-center gap-1">
        <input
          type="number"
          min={0}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="w-28 border border-primary-400 rounded px-1.5 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
        <button
          onClick={handleSave}
          disabled={mutation.isPending}
          className="px-2 py-0.5 text-xs bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50"
        >
          저장
        </button>
        <button
          onClick={() => setEditing(false)}
          className="px-2 py-0.5 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
        >
          취소
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end gap-1.5 group">
      <span className="tabular-nums">{(currentTarget ?? 0).toLocaleString()}원</span>
      <button
        onClick={() => {
          setInputValue(String(currentTarget ?? 0));
          setEditing(true);
        }}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-gray-200"
        title="목표 후원금 수정"
      >
        <svg className="w-3.5 h-3.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H8v-2.414a2 2 0 01.586-1.414z" />
        </svg>
      </button>
    </div>
  );
}

export default function AdminPetitionsPage() {
  const [statusFilter, setStatusFilter] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showBulkDonation, setShowBulkDonation] = useState(false);
  const [bulkDonationInput, setBulkDonationInput] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'petitions', statusFilter],
    queryFn: () => getPetitions({ status: statusFilter || undefined, pageSize: 100 }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deletePetition(id),
    onSuccess: () => {
      toast.success('청원이 삭제되었습니다.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'petitions'] });
      setConfirmDeleteId(null);
    },
    onError: (err: Error) => {
      toast.error(err.message || '삭제 중 오류가 발생했습니다.');
      setConfirmDeleteId(null);
    },
  });

  const bulkDonationMutation = useMutation({
    mutationFn: async (value: number) => {
      await Promise.all(petitions.map((p) => adminApi.updatePetitionDonationTarget(p.id, value)));
    },
    onSuccess: () => {
      toast.success(`${petitions.length}개 청원의 목표 후원금이 일괄 업데이트되었습니다.`);
      queryClient.invalidateQueries({ queryKey: ['admin', 'petitions'] });
      setShowBulkDonation(false);
      setBulkDonationInput('');
    },
    onError: (err: Error) => {
      toast.error(err.message || '일괄 업데이트 중 오류가 발생했습니다.');
    },
  });

  const handleBulkDonationSave = () => {
    const parsed = parseInt(bulkDonationInput, 10);
    if (isNaN(parsed) || parsed < 0) {
      toast.error('0 이상의 숫자를 입력해주세요.');
      return;
    }
    bulkDonationMutation.mutate(parsed);
  };

  const petitions = data?.items ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">청원 관리</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setShowBulkDonation(true); setBulkDonationInput(''); }}
            disabled={petitions.length === 0}
            className="px-3 py-2 text-sm font-medium border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            목표 후원금 일괄 설정
          </button>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-500">
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {showBulkDonation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowBulkDonation(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-gray-900">목표 후원금 일괄 설정</h4>
              <button
                type="button"
                onClick={() => setShowBulkDonation(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
                aria-label="닫기"
              >
                ×
              </button>
            </div>
            <p className="text-sm text-gray-500">
              현재 조회된 <span className="font-semibold text-gray-800">{petitions.length}개</span> 청원의 목표 후원금을 일괄 변경합니다.
            </p>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">목표 후원금 (원)</label>
              <div className="relative">
                <input
                  type="number"
                  min={0}
                  value={bulkDonationInput}
                  onChange={(e) => setBulkDonationInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleBulkDonationSave(); if (e.key === 'Escape') setShowBulkDonation(false); }}
                  placeholder="예: 1000000"
                  autoFocus
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">원</span>
              </div>
              {bulkDonationInput && !isNaN(parseInt(bulkDonationInput, 10)) && parseInt(bulkDonationInput, 10) >= 0 && (
                <p className="mt-1 text-xs text-blue-600">
                  {parseInt(bulkDonationInput, 10).toLocaleString()}원으로 일괄 설정됩니다.
                </p>
              )}
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowBulkDonation(false)}
                className="flex-1 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleBulkDonationSave}
                disabled={bulkDonationMutation.isPending || !bulkDonationInput}
                className="flex-1 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {bulkDonationMutation.isPending ? `적용 중...` : '일괄 적용'}
              </button>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-16 text-gray-400">불러오는 중...</div>
      ) : petitions.length === 0 ? (
        <div className="text-center py-16 text-gray-400">청원이 없습니다.</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">제목</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600 w-24">상태</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600 w-24">서명 수</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600 w-32">목표 서명</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600 w-36">목표 후원금</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600 w-36">등록일</th>
                <th className="px-4 py-3 text-center font-medium text-gray-600 w-24">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {petitions.map((petition) => {
                const statusInfo = STATUS_LABELS[petition.status] ?? { label: petition.status, className: 'bg-gray-100 text-gray-600' };
                return (
                  <tr key={petition.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <a
                        href={`/petitions/${petition.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 hover:text-primary-600 hover:underline line-clamp-1"
                      >
                        {petition.title}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${statusInfo.className}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-600">
                      {petition.signatureCount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <TargetCell
                        petitionId={petition.id}
                        currentTarget={petition.targetSignatureCount}
                      />
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <DonationTargetCell
                        petitionId={petition.id}
                        currentTarget={petition.targetDonationAmount}
                      />
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(petition.createdAt).toLocaleDateString('ko-KR')}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {confirmDeleteId === petition.id ? (
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => deleteMutation.mutate(petition.id)}
                            disabled={deleteMutation.isPending}
                            className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                          >
                            확인
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                          >
                            취소
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteId(petition.id)}
                          className="px-3 py-1 text-xs font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          삭제
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-xs text-gray-400">
        * 삭제된 청원은 복구할 수 없습니다. 신중하게 사용해 주세요.
      </p>
    </div>
  );
}
