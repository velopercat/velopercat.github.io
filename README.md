# velopercat 포트폴리오

Astro로 만든 정적 포트폴리오입니다. 첫 프로젝트는 범양냉방코리아 웹사이트의 XE → Astro 전환입니다.

## 로컬 개발

```sh
pnpm install
pnpm astro dev --background
pnpm astro dev status
pnpm astro dev logs
pnpm astro dev stop
```

`pnpm build`로 정적 사이트를 생성합니다. 결과물은 `dist/`에 저장됩니다.

## 구성

- `src/pages/index.astro` — 프로젝트 개요와 작업 내용
- `src/components/Comparison.astro` — 8개 화면의 전후 비교 및 확대
- `src/styles/global.css` — 반응형 레이아웃과 공통 스타일
- `public/bumyang/` — v1 저장 HTML과 v2 정적 빌드를 폭 1440px로 캡처한 전체 화면, 미리보기 및 이전 모바일 검수 화면
