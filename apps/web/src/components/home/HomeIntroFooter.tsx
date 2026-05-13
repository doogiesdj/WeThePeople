import Link from 'next/link';

const STATS = [
  { label: '누적 청원', value: '2,847건' },
  { label: '누적 서명', value: '318만 명' },
  { label: '달성 청원', value: '412건' },
  { label: '후원 참여', value: '1,247명' },
];

const NAV_LINKS = [
  {
    heading: '플랫폼',
    links: [
      { label: '청원 둘러보기', href: '/petitions' },
      { label: '청원 시작하기', href: '/petitions/new' },
      { label: '서명 현황', href: '/petitions?sort=signatures' },
      { label: '후원하기', href: '/#donation' },
    ],
  },
  {
    heading: '안내',
    links: [
      { label: '플랫폼 소개', href: '/about' },
      { label: '자주 묻는 질문', href: '/faq' },
      { label: '청원 가이드', href: '/guide' },
      { label: '공지사항', href: '/notices' },
    ],
  },
  {
    heading: '법적 고지',
    links: [
      { label: '이용약관', href: '/terms' },
      { label: '개인정보처리방침', href: '/privacy' },
      { label: '쿠키 정책', href: '/cookies' },
      { label: '청소년 보호정책', href: '/youth-policy' },
    ],
  },
];

const SOCIAL = [
  {
    name: 'X(Twitter)',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.261 5.632 5.901-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export function HomeIntroFooter() {
  return (
    <footer className="border-t border-gray-100 pt-16 pb-8">
      {/* Top: mission + stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-extrabold text-primary-600 tracking-tight">ChangeNext</span>
            <span className="text-xs font-medium text-gray-400 border border-gray-200 rounded-full px-2 py-0.5">Beta</span>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-4 max-w-sm">
            ChangeNext는 시민의 목소리가 실질적인 변화로 이어질 수 있도록 청원·서명·후원을 하나의 플랫폼에서 연결합니다.
            온톨로지 기반 자동 분류와 투명한 운영 통계로 더 신뢰할 수 있는 시민 참여를 지향합니다.
          </p>
          <div className="flex flex-wrap gap-2">
            {SOCIAL.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-primary-100 hover:text-primary-600 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-gray-50 rounded-xl px-4 py-3">
              <p className="text-lg font-extrabold text-gray-900 tabular-nums">{s.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mid: nav links */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mb-12">
        {NAV_LINKS.map((col) => (
          <div key={col.heading}>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom: legal + copyright */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-gray-100">
        <div className="text-xs text-gray-400 space-y-0.5">
          <p>㈜체인지넥스트 · 대표 홍길동 · 사업자등록번호 123-45-67890</p>
          <p>서울특별시 중구 세종대로 00길 00 · 고객센터 02-000-0000 · help@changenext.kr</p>
          <p className="mt-1">통신판매업신고 제2026-서울중구-00000호 · 후원금품 모집 등록번호 제0000호</p>
        </div>
        <p className="text-xs text-gray-300 flex-shrink-0">
          © 2026 ChangeNext. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
