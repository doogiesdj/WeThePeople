# ChangeNext 프로젝트 현황

> 작성일: 2026-05-13  
> 브랜치: master  
> 목표: 청원 + 후원 + 온톨로지 기반 자동분류 + 운영 대시보드를 갖춘 시민참여 플랫폼

---

## 1. 완료된 작업 (Done)

### 1-1. 인프라 / 공통

| 항목 | 상태 | 비고 |
|------|------|------|
| Monorepo 구조 (apps/api, apps/web, packages/) | ✅ | Turborepo 기반 |
| PostgreSQL + Prisma 스키마 전체 설계 | ✅ | 14개 모델 완성 |
| NestJS 공통 Guard / Decorator / Interceptor | ✅ | JWT, Roles, Response |
| Next.js App Router 기본 구조 | ✅ | layout, middleware 포함 |
| Docker Compose 로컬 개발 환경 | ✅ | postgres, api, web |
| packages/shared (공통 타입, 유틸) | ✅ | 페이지네이션, 상수 등 |
| packages/ontology (분류 엔진 기반) | ✅ | 룰 기반 MVP |

### 1-2. 인증 / 사용자

| 항목 | 상태 | 비고 |
|------|------|------|
| 회원가입 / 로그인 (JWT) | ✅ | bcrypt + JWT strategy |
| 비밀번호 찾기 / 재설정 (이메일 토큰) | ✅ | Nodemailer 연동 |
| 이메일 인증 구조 | ✅ | mail.service.ts |
| 프로필 조회 / 수정 | ✅ | /my 페이지 |
| 비밀번호 변경 (마이페이지) | ✅ | |
| 사용자 역할: guest / user / petition_creator / moderator / admin | ✅ | UserRole enum |
| 사용자 상태: active / suspended / deleted | ✅ | UserStatus enum |

### 1-3. 청원

| 항목 | 상태 | 비고 |
|------|------|------|
| 청원 생성 / 수정 / 삭제 | ✅ | |
| 청원 목록 (페이지네이션, 필터링) | ✅ | 카테고리·지역·상태 필터 |
| 청원 상세 페이지 | ✅ | |
| 청원 상태 관리 (review→published→closed/achieved) | ✅ | |
| 청원 업데이트 포스트 (작성자 진행상황) | ✅ | PetitionUpdate 모델 |
| 온톨로지 자동 분류 (룰 기반 MVP) | ✅ | 청원 등록 시 비동기 실행 |
| 분류 결과 저장 (히스토리 테이블) | ✅ | PetitionClassificationResult |

### 1-4. 서명

| 항목 | 상태 | 비고 |
|------|------|------|
| 서명 등록 (1인 1서명) | ✅ | unique(petitionId, userId) |
| 서명 시 인구통계 수집 (지역·연령대·성별) | ✅ | 최소 PII 원칙 적용 |
| 서명 취소 | ✅ | |
| 서명 수 캐시 업데이트 | ✅ | signatureCountCached |

### 1-5. 후원

| 항목 | 상태 | 비고 |
|------|------|------|
| 후원 의도 생성 (Payment Intent) | ✅ | 청원별 / 플랫폼 전체 |
| 결제 확인 (Confirm Payment) | ✅ | |
| 결제 제공자 인터페이스 (Mock / Toss) | ✅ | Provider 패턴 |
| Webhook 수신 처리 | ✅ | 멱등성 키 처리 |
| 정기 후원 (BillingSubscription) | ✅ | DB 스키마 완성, API 미구현 |
| 홈 화면 후원 폼 (플랫폼 직접 후원) | ✅ | DonationForm 컴포넌트 |

### 1-6. 댓글

| 항목 | 상태 | 비고 |
|------|------|------|
| 댓글 작성 / 삭제 (소프트 삭제) | ✅ | |
| 대댓글 (1단계 스레드) | ✅ | parentId 기반 |
| 댓글 목록 조회 | ✅ | 작성자 정보 포함 |
| 청원 목록에서 댓글 수 표시 버튼 | ✅ | |

### 1-7. 관리자

| 항목 | 상태 | 비고 |
|------|------|------|
| 관리자 로그인 전용 페이지 | ✅ | /admin/login |
| 관리자 대시보드 (KPI, 그래프 자리) | ✅ | KpiCard, ChartPlaceholder |
| 청원 관리 (목록·상태변경) | ✅ | |
| 사용자 관리 (역할·상태 변경) | ✅ | |
| Review Queue (검토 대기 목록 / 승인·거절) | ✅ | ReviewQueueTable |
| 재분류 버튼 (ReclassifyButton) | ✅ | |
| Audit Log 조회 | ✅ | AdminAuditLog 모델·페이지 |

### 1-8. 카테고리 / 지역

| 항목 | 상태 | 비고 |
|------|------|------|
| 카테고리 트리 (3단계: 대·중·소분류) | ✅ | self-referential |
| 지역 트리 (시도·시군구·읍면동) | ✅ | |
| 의사결정자 (DecisionMaker) 기본 구조 | ✅ | 기관/담당자 연결 |

---

## 2. 미완성 / 개선 필요 작업 (To-Do)

### 2-1. 핵심 기능 보완 (Priority: HIGH)

#### 온톨로지 / 자동 분류
- [ ] **카테고리 시드 데이터** — `petition_categories` 테이블에 실제 분류 코드 입력 없이 분류 결과가 DB에 저장되지 않음
- [ ] **분류 정확도 향상** — 룰 기반에서 키워드 사전·정규식 확장 필요
- [ ] **분류 실패 시 Review Queue 자동 투입** — `reviewRequired=true`일 때 큐에 자동 삽입하는 로직 연결
- [ ] **ML / 임베딩 기반 분류** — packages/ontology에 LLM·임베딩 확장 포인트 준비됨, 구현 필요

#### 대시보드 통계
- [ ] **실제 집계 쿼리 구현** — ChartPlaceholder를 실제 차트(Recharts 등)로 교체
- [ ] **서명/후원 통계 API** — 날짜별·카테고리별·지역별 집계 엔드포인트
- [ ] **인구통계 분석** — 서명자 연령대·성별·지역 분포 시각화

#### 청원 검색
- [ ] **전문 검색(Full-text Search)** — 현재 Prisma `contains` 기반; OpenSearch/Elasticsearch 연동으로 교체
- [ ] **해시태그 검색 / 필터링** — hashtags 필드 존재하나 검색 UI 없음
- [ ] **검색 자동완성** — 제목·카테고리 자동완성 UX

### 2-2. 사용자 경험 (Priority: HIGH)

#### 청원 상세 페이지
- [ ] **댓글 UI 컴포넌트** — 백엔드 API 완성, 프론트엔드 CommentSection 컴포넌트 작성 필요
- [ ] **서명 진행 바** — targetSignatureCount 대비 현재 달성률 시각화
- [ ] **청원 업데이트 타임라인** — PetitionUpdate 목록 표시 UI
- [ ] **SNS 공유 버튼** — URL 공유, 카카오·트위터·페이스북

#### 청원 목록 / 홈
- [ ] **인기순·최신순·서명임박순 정렬** — 백엔드 sort 파라미터 있으나 UI 컨트롤 미완성
- [ ] **카테고리 네비게이션** — 3단계 카테고리 트리 브라우징 UI
- [ ] **홈 인기 청원 섹션** — 서명 수 기준 상위 노출

#### 마이페이지
- [ ] **내 서명 목록** — 내가 서명한 청원 조회
- [ ] **내 후원 내역** — 후원 히스토리 및 영수증 다운로드
- [ ] **내 청원 관리** — 내가 작성한 청원 상태 추적
- [ ] **알림 설정** — 이메일 알림 수신 여부

### 2-3. 후원 / 결제 (Priority: MEDIUM)

- [ ] **정기 후원 API** — BillingSubscription CRUD (스키마는 완성, 서비스 미구현)
- [ ] **정기 후원 관리 UI** — 구독 목록, 일시정지, 해지
- [ ] **Toss Payments 실제 연동 테스트** — 현재 Mock Provider로만 동작 확인
- [ ] **후원 영수증 / 이메일 발송** — 결제 완료 시 자동 이메일
- [ ] **환불 처리 플로우** — refund API + 운영자 UI

### 2-4. 운영 / 관리자 (Priority: MEDIUM)

- [ ] **대시보드 실시간성** — WebSocket 또는 SSE 기반 실시간 카운트
- [ ] **Review Queue 담당자 배정** — assignedModeratorId 자동 배분 로직
- [ ] **Audit Log 필터링 / 내보내기** — 날짜·액션·대상 필터, CSV 내보내기
- [ ] **공지사항 / 배너 관리** — 운영자가 홈 배너 등록·관리
- [ ] **스팸·욕설 필터** — 댓글·청원 내용 자동 필터링

### 2-5. 기술 인프라 (Priority: MEDIUM)

- [ ] **Redis 캐시 레이어** — 목록 쿼리 캐시, Rate Limit 구현
- [ ] **Rate Limiting** — API 남용 방지 (NestJS Throttler)
- [ ] **이미지 업로드** — S3 호환 스토리지 연동 (청원 대표 이미지, 아바타)
- [ ] **DB 시드 데이터** — categories, regions 실제 데이터 입력 스크립트
- [ ] **이메일 템플릿** — HTML 이메일 템플릿 (현재 plaintext)

### 2-6. 보안 / 품질 (Priority: HIGH)

- [ ] **Rate Limiting 전 엔드포인트 적용** — 현재 미적용
- [ ] **입력값 검증 강화** — DTO Validation 일부 누락 (페이지네이션 등)
- [ ] **테스트 커버리지** — spec 파일 3개만 존재, 80% 목표에 미달
- [ ] **CSP 헤더 설정** — Next.js middleware에 보안 헤더 추가
- [ ] **환경변수 검증** — 앱 시작 시 필수 env 존재 확인 (Joi/Zod)

### 2-7. 배포 / CI-CD (Priority: LOW)

- [ ] **GitHub Actions CI** — lint + test + build 자동화
- [ ] **컨테이너 이미지 최적화** — 멀티스테이지 Dockerfile
- [ ] **프로덕션 환경 설정** — 도메인, SSL, 리버스 프록시 (Nginx/Caddy)
- [ ] **모니터링** — Sentry 에러 수집, 로그 수집 파이프라인

---

## 3. DB 스키마 현황 요약

| 모델 | 설명 | 상태 |
|------|------|------|
| User | 사용자 (역할·상태·소프트삭제) | ✅ 완성 |
| PetitionCategory | 카테고리 트리 (3단계) | ✅ 스키마 완성, 시드 미입력 |
| Petition | 청원 (상태머신·캐시 카운터) | ✅ 완성 |
| PetitionCategoryMapping | 청원↔카테고리 N:M | ✅ 완성 |
| PetitionClassificationResult | 분류 결과 히스토리 | ✅ 완성 |
| PetitionUpdate | 청원 진행상황 업데이트 | ✅ 완성 |
| Signature | 서명 (인구통계 포함) | ✅ 완성 |
| Donation | 후원 (one-time/recurring) | ✅ 완성 |
| PaymentAttempt | 결제 시도 감사 로그 | ✅ 완성 |
| BillingSubscription | 정기후원 구독 | ✅ 스키마 완성, API 미구현 |
| Region | 지역 트리 | ✅ 스키마 완성, 시드 미입력 |
| DecisionMaker | 청원 대상 기관/담당자 | ✅ 완성 |
| ReviewQueue | 검토 대기열 | ✅ 완성 |
| WebhookEvent | PG 웹훅 멱등성 처리 | ✅ 완성 |
| Comment | 댓글 (1단계 스레드) | ✅ 완성 |
| AdminAuditLog | 운영자 행위 로그 | ✅ 완성 |

---

## 4. 다음 세션 권장 작업 순서

1. **카테고리·지역 시드 데이터 입력** — 분류 엔진이 실제로 작동하려면 필수
2. **청원 상세 페이지 댓글 UI** — CommentSection 컴포넌트 구현
3. **대시보드 실제 통계 API + 차트** — ChartPlaceholder → Recharts
4. **청원 목록 검색·정렬 UI 완성** — 현재 백엔드만 준비됨
5. **Rate Limiting + 보안 헤더** — 운영 투입 전 필수
6. **테스트 커버리지 확보** — 핵심 서비스 단위 테스트
