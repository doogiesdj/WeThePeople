# CLAUDE.md

## Project Identity

이 프로젝트는 **청원 + 후원 + 온톨로지 기반 자동분류 + 통계 대시보드**를 제공하는 시민참여 플랫폼이다.  
서비스의 기본 방향은 Change.org 스타일의 청원 플랫폼을 참고하되, 다음 차별점을 가진다:

1. 청원 등록 시 **Ontology 기반 자동 분류**
2. 청원별 및 플랫폼 단위 **후원 기능**
3. 서명/후원/카테고리/인구통계 기반 **운영 대시보드**
4. 운영자가 검토 가능한 **Review Queue 중심 운영 구조**

이 프로젝트의 목표는 단순 게시판이 아니라,  
**청원 생성 → 분류 → 공개 → 서명 → 후원 → 확산 → 통계 분석 → 운영 검토**  
흐름을 가진 실제 서비스형 플랫폼을 구축하는 것이다.

---

## Primary Goal

이 프로젝트에서 Claude가 수행해야 할 최우선 목표는 다음과 같다:

- 안정적인 웹 서비스 구조를 구축한다
- 유지보수 가능한 모듈형 아키텍처를 유지한다
- 프론트/백엔드/DB/분류 엔진 간 계약을 일관성 있게 유지한다
- 온톨로지 기반 분류와 운영 검토 프로세스를 중심으로 구현한다
- MVP를 빠르게 만들되, 이후 확장을 고려한 구조를 택한다

---

## Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React Query 또는 Next 내장 데이터 패턴 중 일관된 방식 선택
- Zod 기반 폼 검증

### Backend
- NestJS
- TypeScript
- Prisma
- PostgreSQL
- class-validator / class-transformer
- Swagger (선택적)

### Infra / Supporting
- Redis (캐시 / 큐 확장 가능성) — 미구현
- OpenSearch 또는 Elasticsearch (후속 검색 확장) — 미구현
- S3 호환 스토리지 (첨부파일) — 미구현
- Docker / docker-compose for local dev — 구현 완료

### Analytics / Dashboard
- 우선 내부 DB 기반 집계
- 추후 외부 웹분석 도구 연동 가능하게 확장

### Ontology / Classification
- `packages/ontology` 내부 모듈화
- 현재: 룰 기반 + 키워드 사전 MVP 구현됨
- 이후: 임베딩/ML/LLM 확장 가능 구조로 설계됨

---

## Repository Structure

```txt
apps/
  web/              # Next.js frontend
  api/              # NestJS backend

packages/
  shared/           # 공통 타입, 유틸, 상수
  ontology/         # 카테고리, 사전, 룰, 분류 엔진
  ui/               # 공통 UI 컴포넌트 (필요시)

docs/
  prd/
  architecture/
  ontology/
  api/
  prompts/

infra/
  docker/
  scripts/

.claude/
CLAUDE.md
```

---

## Implementation Status (2026-05-13 기준)

> 이 섹션은 세션마다 업데이트되어야 한다.  
> 상세 내용은 `PROJECT_STATUS.md` 참조.

### 완료 (✅ Done)

| 영역 | 항목 |
|------|------|
| 인프라 | Turborepo 모노레포, Prisma 스키마(16개 모델), Docker Compose, packages/shared |
| 인증 | JWT 로그인/회원가입, 비밀번호 재설정, 이메일 인증 구조, 역할·상태 관리 |
| 청원 | 생성/수정/삭제, 목록(페이지네이션·필터), 상세, 상태 관리(review→published→closed) |
| 청원 분류 | `packages/ontology` 룰 기반 MVP, 청원 등록 시 비동기 실행, 분류 결과 히스토리 저장 |
| 청원 업데이트 | `PetitionUpdate` 모델·백엔드 API 완성 |
| 서명 | 1인 1서명, 인구통계 수집(지역·연령대·성별), 서명 취소, 서명 수 캐시 |
| 후원 | Payment Intent 생성·확인, Provider 패턴(Mock/Toss), Webhook 처리, 홈 후원 폼 |
| 댓글 | 작성/삭제(소프트), 대댓글(1단계), 목록 조회 |
| 관리자 | 대시보드 KPI 카드, 청원·사용자 관리, Review Queue 테이블, 재분류 버튼, Audit Log |
| 카테고리/지역 | 3단계 카테고리 트리, 지역 트리 스키마, DecisionMaker 구조 |

### 미완성 — 우선순위 HIGH

| # | 기능 | 현황 | 핵심 과제 |
|---|------|------|-----------|
| 1 | **온톨로지 자동분류 완성** | 백엔드 룰 기반 MVP ✅, 시드 데이터·정확도 미완 | `petition_categories` 시드 입력, 키워드 사전 확장, 분류 실패 시 Review Queue 자동 투입 |
| 2 | **카테고리 기반 탐색 UI** | 백엔드 API ✅, 프론트 탐색 UI 미완 | 3단계 카테고리 네비게이션 컴포넌트, 카테고리별 청원 목록 페이지 |
| 3 | **청원 업데이트 UI** | 백엔드 모델·API ✅, 프론트 타임라인 UI 미완 | 상세 페이지 내 `PetitionUpdate` 타임라인 컴포넌트 |
| 4 | **운영 대시보드 통계** | KPI 카드 레이아웃 ✅, 실제 집계 쿼리·차트 미완 | 날짜별·카테고리별·지역별 집계 API, Recharts 차트 교체 |
| 5 | **보안 강화** | JWT·bcrypt ✅, Rate Limiting·CSP 미적용 | NestJS Throttler, Next.js 보안 헤더, 환경변수 Zod 검증 |
| 6 | **테스트 커버리지** | spec 파일 3개만 존재 | 핵심 서비스 단위 테스트, 80% 목표 |

### 미완성 — 우선순위 MEDIUM

| # | 기능 | 현황 | 핵심 과제 |
|---|------|------|-----------|
| 7 | **지역/연령/성별 집계 시각화** | 서명 인구통계 데이터 수집 ✅, 시각화 미구현 | 집계 API 엔드포인트, 분포 차트 UI |
| 8 | **Review Queue 운영 UI 완성** | `review-queue.service.ts` ✅, 담당자 배정·필터 미완 | assignedModeratorId 자동 배분, 상태별 필터 UI |
| 9 | **검색 기능** | Prisma `contains` 기반 기초 검색만 존재 | 전문 검색(Full-text Search), 해시태그 필터, 자동완성 |
| 10 | **청원 목록 UX** | 백엔드 sort 파라미터 ✅, UI 컨트롤 미완 | 인기순·최신순·서명임박순 정렬 UI |
| 11 | **청원 상세 페이지 UX** | 댓글 API ✅, 서명 진행 바·SNS 공유 미완 | CommentSection 컴포넌트, 서명 달성률 진행 바, 공유 버튼 |
| 12 | **마이페이지 완성** | 프로필 조회/수정 ✅, 서명·후원 내역 페이지 미완 | 내 서명 목록, 내 후원 내역, 내 청원 관리 |
| 13 | **정기 후원** | `BillingSubscription` 스키마 ✅, API·UI 미구현 | 구독 CRUD API, 관리 UI |

### 미완성 — 인프라 / 기타

| # | 기능 | 현황 |
|---|------|------|
| 14 | **Redis 캐시 레이어** | 미구현 — 목록 쿼리 캐시, Rate Limit 연동 필요 |
| 15 | **이메일 인증 플로우 완성** | `mail.service.ts` ✅ — HTML 템플릿·트리거 조건 일부 미완 |
| 16 | **이미지 업로드** | 미구현 — S3 연동, 청원 대표 이미지·아바타 |
| 17 | **DB 시드 데이터** | 미입력 — categories, regions 실제 데이터 스크립트 |
| 18 | **GitHub Actions CI** | 미구현 — lint + test + build 자동화 |
| 19 | **E2E 테스트** | 없음 |

---

## DB Schema (16 Models)

| 모델 | 상태 | 비고 |
|------|------|------|
| User | ✅ | 역할·상태·소프트삭제 |
| PetitionCategory | ✅ 스키마 | 시드 데이터 미입력 |
| Petition | ✅ | 상태머신·캐시 카운터 |
| PetitionCategoryMapping | ✅ | N:M |
| PetitionClassificationResult | ✅ | 분류 결과 히스토리 |
| PetitionUpdate | ✅ | 진행상황 업데이트 |
| Signature | ✅ | 인구통계 포함 |
| Donation | ✅ | one-time/recurring |
| PaymentAttempt | ✅ | 결제 감사 로그 |
| BillingSubscription | ✅ 스키마 | API 미구현 |
| Region | ✅ 스키마 | 시드 데이터 미입력 |
| DecisionMaker | ✅ | |
| ReviewQueue | ✅ | |
| WebhookEvent | ✅ | 멱등성 처리 |
| Comment | ✅ | 1단계 스레드 |
| AdminAuditLog | ✅ | |

---

## Next Session Recommended Order

1. **카테고리·지역 시드 데이터 입력** — 분류 엔진이 실제로 동작하는 전제 조건
2. **청원 상세 페이지 UI 완성** — CommentSection, 서명 진행 바, PetitionUpdate 타임라인
3. **대시보드 실제 통계 API + Recharts 차트** — ChartPlaceholder 교체
4. **Rate Limiting + 보안 헤더** — 운영 투입 전 필수
5. **카테고리 네비게이션 UI** — 3단계 트리 브라우징
6. **테스트 커버리지 확보** — 핵심 서비스 단위 테스트

---

## Development Conventions

### API Response Format
모든 API 응답은 다음 envelope 형식을 사용한다:
```typescript
{ success: boolean; data: T | null; error: string | null; meta?: PaginationMeta }
```

### Classification Flow
청원 등록 → `packages/ontology` 룰 기반 분류 → `PetitionClassificationResult` 저장 → 신뢰도 낮으면 `ReviewQueue` 자동 투입

### Role Hierarchy
`guest` < `user` < `petition_creator` < `moderator` < `admin`

### Payment Provider Pattern
`IPaymentProvider` 인터페이스 → `MockPaymentProvider` (개발) / `TossPaymentProvider` (운영)
환경변수 `PAYMENT_PROVIDER`로 전환.
