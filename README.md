# 주식 커뮤니티 유틸리티 툴킷 (Stock Community Toolkit)

한국 개인투자자 및 주식 커뮤니티(예: 아카라이브 주식채널 등)에서 바로 사용할 수 있는 **100% 브라우저 실행·무백엔드(Zero-Backend)** 오픈소스 계산기 모음입니다.

- **라이브 데모 (GitHub Pages):** https://ohhyeongeun.github.io/stock-community-toolkit/
- **라이선스:** MIT License
- **개인정보·API 키:** 일체 사용하지 않으며 모든 입력값은 사용자 브라우저(`localStorage`)에만 저장됩니다.

> **면책 안내:** 투자 권유가 아닌 계산·기록용 도구이며, 세율·수수료는 변동될 수 있어 이용 중인 증권사·국세청 기준을 확인하세요. 본 프로젝트는 아카라이브(Arca.live) 및 특정 증권사·기관과 제휴하거나 공식 인증받은 서비스가 아닙니다.

## 포함된 도구 (5종)

1. **물타기·평단가·본전 계산기**
   - `KRW` / `USD` 통화 전환
   - 기존 보유 평단·수량 + 다단계 분할 매수(추가/삭제/3단계 하락 프리셋)
   - 새 평균 단가, 평단 변화, 현재가 대비 **본전 필요 상승률(%)**, 단계별 누적 표
2. **수수료·세금 반영 실수익 계산기**
   - 국내주식 프리셋 (2026년 참고 기준: 코스피 0.20%, 코스닥 0.20%, 코넥스 0.10%, ETF/ETN 0%, 수수료 직접 수정 가능)
   - 해외주식(미국) 프리셋 (SEC Fee 0.00206%·최소 $0.01, 환전 스프레드, **연 250만 원 기본공제 후 22% 양도소득세 추정기**)
   - 세후 순손익, 세후 수익률, 손익분기 매도가(본전 단가)
   - *모든 세율·수수료율은 사용자가 직접 수정 가능한 추정치입니다.*
3. **환율(USD/KRW) 손익 민감도 시뮬레이터**
   - 주가 수익률(%) × 환율 변동률(%) 5×5 히트맵 테이블
   - 공식: `(1 + 주가수익률) × (1 + 환율변동률) - 1`
   - 셀 클릭 시 원화 평가금액·환차손익 효과 상세 표시
4. **손익비·포지션 사이징(리스크 룰) 계산기**
   - 계좌 총자산, 1회 최대 허용 리스크(0.5% / 1% / 2% / 3% 프리셋), 진입가·손절가·목표가
   - 권장 최대 매수 수량, 투입 비중, 손익비(R:R), 손익분기 승률, **손실 복구 필요 수익률(Drawdown Recovery) 표**
5. **커뮤니티 인증 요약 카드 생성기**
   - **비율(%) 전용 모드** 및 **금액 가림(모자이크)** 토글 지원
   - HTML5 Canvas 기반 `1080×600` PNG 이미지 다운로드 (다크/라이트 카드 테마)
   - 커뮤니티 게시용 일반 텍스트 및 마크다운 원클릭 복사

## 기술 스택 & 특징

- 단일 `index.html` 파일 (외부 CDN·트래커·API 호출 없음, 오프라인 즉시 실행 가능)
- 모바일·데스크톱 반응형 UI, 다크/라이트 테마 및 색상 팔레트 전환(KR 빨강/파랑 ↔ 글로벌 초록/빨강)
- `localStorage` 자동 저장 및 초기화 모달

## English Summary

**Stock Community Toolkit** is a fast, mobile-friendly, 100% client-side, zero-backend utility web app for Korean retail investors and stock communities.

- **Averaging Down & Breakeven Calculator** (KRW/USD, multi-step split-buy table)
- **Fee & Tax Net Return Calculator** (editable KR transaction tax presets & US SEC fee + 2.5M KRW deduction / 22% capital gains tax estimator)
- **USD/KRW FX Sensitivity Heatmap** (stock return % × FX change % → net KRW return)
- **Risk:Reward & Position Sizing Calculator** (max risk %, suggested quantity, drawdown recovery table)
- **Community Summary Card Generator** (%-only mode, amount masking, 1080×600 PNG export, text/Markdown copy)

All calculations run locally in your browser using `localStorage` only. No API keys, no scraping, no personal data, and no affiliation with Arca.live or any brokerage.

## License

MIT © 2026 ohhyeongeun
