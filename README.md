# PRISM — 2022 개정 확률과 통계 · 공개 랜딩 페이지

PRISM 확률과 통계 3권 분권(+별권 해설편) 문제집을 소개하는 정적 웹페이지입니다.
순수 HTML / CSS / JS + 최적화 WebP 이미지 + 셀프호스팅 서브셋 폰트로만 구성되어, GitHub Pages에서 바로 서비스됩니다.

- **공개 주소**: https://leeharang090115-oss.github.io/prism-/
- **배포 방식**: `main` 브랜치 루트를 GitHub Pages로 배포 (`.nojekyll` 포함, Jekyll 빌드 없음)

## 폴더 구조

```
index.html              랜딩 페이지 본문
assets/css/style.css    디자인 시스템 (매트 블랙 #0F0F11 · 오프화이트 #FAF8F4 · 프리즘 스펙트럼 1줄기)
assets/js/main.js       미리보기 탭 · 라이트박스(확대/원본 크기/이전·다음/키보드) · 샘플 버튼 상태
assets/img/             표지 6종·내지 8쪽 WebP(–sm/–lg 두 크기), og.jpg, favicon.svg, apple-touch-icon.png
assets/fonts/           Noto Sans KR · Noto Serif KR 가변 폰트(페이지에 쓰인 글자만 서브셋한 woff2)
```

원본 이미지 출처: `work/prism/v10_분권/samples/` (표지 6장 1749×2481, 내지 14장 1457×2067)
→ 표지 `-sm` 560w / `-lg` 1000w, 내지 `-sm` 900w / `-lg` 1457w WebP.

## 1단원 무료 샘플 PDF 공개 시 바꿀 곳

아직 샘플 PDF는 공개 전(버튼이 `샘플 PDF 공개 준비 중` 상태)입니다. 공개할 때는 둘 중 하나만 하면 됩니다.

1. `assets/js/main.js` 맨 위 **`SAMPLE_PDF_URL`** 값에 PDF 경로를 넣는다 (예: `'assets/PRISM_1단원_무료샘플.pdf'`).
   → 버튼이 자동으로 `<a download>1단원 샘플 PDF 받기</a>`로 바뀝니다.
2. 또는 `index.html`의 `id="sampleDownload"` 버튼을 링크 태그로 직접 교체한다. (`index.html` 안 주석 참고)

PDF 파일은 `assets/` 아래에 두고, 같은 커밋에 포함해 푸시하면 됩니다.
샘플 공개 상태에 맞춰 `index.html`의 ‘공개 예정’ 배지·안내 문구와 `og.jpg`도 함께 갱신하면 좋습니다.

## 로컬 미리보기

```bash
cd work/prism/web
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 열기
```

## 검증 스크립트 (작업 환경)

`work/prism/web_verify.py` — 로컬 서버를 임시로 띄워 Playwright로 모바일 390×844 · 데스크톱 1280×800을 검사합니다.
(콘솔/페이지 에러 0, 이미지 깨짐 0, 가로 스크롤 0, 레이아웃 겹침 0, 탭·라이트박스·키보드 동작)
