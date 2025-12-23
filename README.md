# 원신 캐릭터 빙고 게임 🎲

원신(Genshin Impact) 캐릭터를 활용한 실시간 멀티플레이 빙고 게임입니다. 친구들과 함께 즐거운 빙고 대결을 펼쳐보세요!

## ✨ 주요 기능

- **실시간 멀티플레이**: 최대 25명까지 동시 참여 가능
- **자동 게임 진행**: 시스템이 턴을 관리하고 승패를 판정
- **커스터마이징 보드**: 25개의 캐릭터를 직접 선택하여 보드 생성
- **실시간 채팅**: 게임 중 채팅으로 소통
- **랭킹 시스템**: 점수 기반 순위 경쟁
- **반응형 디자인**: 모바일/데스크톱 모두 지원
- **접근성 지원**: 스크린 리더 및 키보드 네비게이션 지원

## 🛠️ 기술 스택

### Frontend

- **Next.js 16**: App Router 기반 최신 React 프레임워크
- **React 19**: 최신 React 버전 사용
- **TypeScript**: 타입 안전성 보장
- **Panda CSS**: 코드 기반 스타일링 시스템

### Backend & Database

- **Supabase**: 실시간 데이터베이스 및 인증
- **PostgreSQL**: 안정적인 데이터 저장

### 상태 관리 & 도구

- **Zustand**: 가벼운 상태 관리
- **TanStack Query**: 서버 상태 관리
- **ESLint + Prettier**: 코드 품질 관리

## 🚀 설치 및 실행

### 요구사항

- Node.js 22+
- Yarn 1.x
- Supabase 계정

### 설치 단계

1. **레포지토리 클론**

```bash
git clone https://github.com/hjlee7856/genshin-impact-bingo.git
cd genshin-impact-bingo
```

2. **의존성 설치**

```bash
yarn install
```

3. **환경 변수 설정**

```bash
cp .env.example .env.local
```

`.env.local` 파일을 열어 다음 값들을 설정하세요:

```env
# JWT 서명용 시크릿
JWT_SECRET=your_secret_here

# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE=your_service_role_key
```

4. **개발 서버 실행**

```bash
yarn dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

### 빌드 및 배포

```bash
# 프로덕션 빌드
yarn build

# 프로덕션 서버 실행
yarn start

# Vercel 배포
yarn deploy
```

## 🎮 게임 방법

### 기본 규칙

1. **보드 생성**: 25개의 원신 캐릭터를 선택하여 빙고 보드를 만듭니다
2. **준비 완료**: 모든 플레이어가 보드를 완성하면 게임이 자동 시작됩니다
3. **턴 진행**: 플레이어들이 번갈아 캐릭터 이름을 뽑습니다
4. **빙고 완성**: 가로/세로/대각선으로 5줄을 먼저 완성하면 승리!

### 게임 모드

- **일반 모드**: 자유롭게 캐릭터 선택
- **관전자 모드**: 게임을 구경만 하기

### 채팅 기능

- 실시간 채팅으로 다른 플레이어와 소통
- 자신의 점수와 순위가 자동 표시

## 📁 프로젝트 구조

```
├── app/                    # Next.js App Router
│   ├── api/               # API 엔드포인트
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 메인 페이지
│   └── error.tsx          # 에러 바운더리
├── components/            # 재사용 컴포넌트
│   ├── BingoGame/        # 메인 게임 컴포넌트
│   ├── BingoBoard/       # 빙고 보드
│   └── ...
├── lib/                   # 비즈니스 로직
│   ├── game.ts           # 게임 로직
│   ├── auth.ts           # 인증 시스템
│   └── supabaseClient.ts # 데이터베이스 클라이언트
├── store/                 # 글로벌 상태
└── styles/                # 글로벌 스타일
```

## 🔧 개발 가이드

### 코드 스타일

- **ESLint**: 코드 품질 검사
- **Prettier**: 코드 포맷팅
- **TypeScript**: 엄격한 타입 체크

### 주요 명령어

```bash
# 린트 실행
yarn test:lint

# 포맷팅 실행
yarn test:prettier

# 번들 분석
ANALYZE=true yarn build
```

### 개발 팁

- 컴포넌트는 `React.memo`로 최적화
- 콜백 함수는 `useCallback` 사용
- 무거운 컴포넌트는 `React.lazy`로 지연 로딩
- 서버 데이터는 `React.cache`로 캐싱

## 📊 성능 최적화

### 적용된 최적화

- **컴포넌트 메모이제이션**: React.memo 및 useCallback 사용
- **코드 스플리팅**: 동적 import로 번들 분할
- **이미지 최적화**: Next.js Image 컴포넌트 + AVIF/WebP 지원
- **데이터 캐싱**: React.cache로 서버 데이터 캐싱
- **실시간 구독 최적화**: Supabase 실시간 연결 최적화

### 번들 크기

- 초기 번들: 최적화된 크기로 유지
- 지연 로딩: 모달 등 무거운 컴포넌트 지연 로딩
- 트리 쉐이킹: 사용하지 않는 코드 자동 제거

## 🚀 배포

### Vercel (권장)

1. GitHub 레포지토리 연결
2. 환경 변수 설정
3. 자동 배포 실행

### 수동 배포

```bash
# 빌드
yarn build

# 서버 실행
yarn start
```

## 🤝 기여

PR과 이슈를 환영합니다!

### 기여 방법

1. Fork 후 브랜치 생성
2. 변경사항 커밋
3. PR 생성
4. 코드 리뷰 후 머지

### 개발 환경 설정

- Node.js 22+ 사용
- Yarn으로 패키지 관리
- ESLint/Prettier 설정 준수

## 📄 라이선스

MIT License

## 📞 문의

이슈나 PR을 통해 문의해주세요.

---

**즐거운 빙고 게임 되세요!**
