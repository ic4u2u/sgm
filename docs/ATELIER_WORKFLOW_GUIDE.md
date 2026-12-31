# 사관M Atelier 하이브리드 운영 가이드 (2-PC · 저비용 · 최고급)

> **목표:** 추가 하드웨어 지출 **0원**으로 현재 보유 중인 **사무실 PC(`YJLee`)**와 **집 PC(`DESKTOP-LGSU9ET`)**를 조합해, **『사주 × 관상 × MBTI』 초프리미엄 하이티켓(₩49,000 ~ ₩790,000 / 월 ₩190,000)** 워크플로우를 즉시 가동합니다.

---

## 1. 장비별 역할 분담 (OPCT OS Multi-Resource)

| 구분 | **사무실 PC (`YJLee`)** | **집 PC (`DESKTOP-LGSU9ET`)** |
|---|---|---|
| **사양** | Win 10 · i5-7500 · 12GB · GT 730 · 여유 155GB | Win 11 Pro · i5-8500 · 16GB · 여유 720GB |
| **역할** | **가벼운 지휘소 (Control Desk)** | **로컬 보안 금고 & 야간 워커 (Private Vault)** |
| **설치 항목** | `OPCT OS`, `ELDO Browser`, `AKAR(경량)` | `OPCT OS`, `ELDO`, `AKAR(원본 금고)`, **`ZERA 5.3 Pico (2.6GB)`** |
| **주의사항** | **로컬 LLM(`ZERA`) 미설치** (12GB RAM 보호) | 민감 원본 사진·VIP 상담 이력은 집 PC에만 보관 |
| **AI 호출** | `Gemini 3 Pro / Flash` API (익명화된 토큰만) | 반복 수집·요약·익명화·야간 배치 (`ZERA Pico`) |

---

## 2. 핵심 보안 원칙 (Zero-Leak Hybrid Flow)

1. **원본 격리:** VIP 고객의 **실명·연락처·얼굴 원본 사진**은 집 PC `AKAR` 프라이빗 룸에 보관합니다.
   * 권장 룸 네이밍 규칙: `VIP-202612-001` (고객명 대신 코드 사용)
2. **익명화 브릿지:** `src/lib/atelier-config.ts`의 `anonymizeForCloudAI()` 규칙에 따라 **명식 구조·MBTI 갭·관상 특징 키워드·익명화된 고민**만 클라우드 AI(`Gemini 3 Pro`)에 전송합니다.
3. **최종 1% 마스터 검수:** AI가 생성한 도시에(Dossier) 초안은 절대 무인 발송하지 않고, **`OPCT` 모바일(`opct.ai/remote`)** 또는 사무실 PC에서 대표님이 3~5분 검수 후 승인합니다.

---

## 3. 설치 체크리스트

### A. 사무실 PC (`YJLee`) — 10분
1. `OPCT OS` 설치: https://opct.ai (`OPCT-Windows-x64-Setup.exe`)
2. `ELDO Browser` 설치: https://eldobrowser.com (Windows 64-bit)
3. `AKAR` 설치 및 1줄 연결: https://akarmemory.com
   ```bash
   npx connect-ai-akar-skill
   ```
4. GitHub 동기화: `ic4u2u/sgm` 최신 pull 후 `/atelier` 페이지 확인

### B. 집 PC (`DESKTOP-LGSU9ET`) — 15분
1. 위 1~3번 동일 설치
2. `OPCT OS` 내부에서 **`ZERA 5.3 Pico` (2.6GB)** 1클릭 설치
3. 야간 루틴 1개 등록 (아래 4번 템플릿 참고)

---

## 4. OPCT OS 바로 쓰는 루틴 템플릿 3종

### 루틴 ① VIP 『Signature Dossier』 제작 파이프라인 (₩290,000)
* **트리거:** `/atelier` 또는 `/s/[slug]` 신청 접수 시
* **Step 1 (집 PC · `ZERA Pico`):** 신청서 데이터 파싱 → `AKAR`에 `VIP-YYYYMM-NNN` 프라이빗 룸 생성 → 개인식별정보 제거
* **Step 2 (사무실 PC · `Gemini 3 Pro`):** 익명화 토큰 기반 100p 목차별 고급 에디토리얼 원고 집필 (원가 ~500~2,000원)
* **Step 3 (`OPCT` 모바일):** 대표님 1차 감수 & 승인 알림
* **Step 4 (`ELDO Browser`):** `/report/[id]` 웹북 링크 발행 및 고객 전달 초안 작성

### 루틴 ② 월간 프라이빗 컨시어지 브리핑 (월 ₩190,000)
* **스케줄:** 매월 1일 오전 08:00
* **실행:** `AKAR` 프라이빗 룸에서 지난달 고민·결정 요약 → 이달 월운 결합 → 1페이지 전략 브리핑 초안 생성 → 대표님 승인 후 발송

### 루틴 ③ ‘조용한 럭셔리’ 브랜드 칼럼 발행
* **스케줄:** 매주 월·수·금 오전 07:30
* **톤앤매너:** *반말·공포 자극·도파민 훅 금지* → 미니멀·지적 에디토리얼 어조
* **실행:** `ZERA Pico`로 리서치/키워드 정리 → `Gemini`로 칼럼 작성 → `ELDO Browser`로 SNS 임시저장 (최종 발행은 승인 후)

---

## 5. 단계별 수익화 & 하드웨어 투자 기준

| 단계 | 누적 매출 기준 | 인프라 구성 |
|---|---|---|
| **Stage 1 (현재)** | ₩0 ~ ₩3,000,000 | **현재 PC 2대 + 클라우드 API** (추가 비용 ₩0 / 월 API ~₩2~3만) |
| **Stage 2** | ₩3,000,000+ | 집 PC `RTX 3060 12GB` 중고 + RAM 32GB (약 50~65만 원) 또는 `Vast.ai` 시간제 |
| **Stage 3** | 월 ₩3,000,000+ 안착 | `Mac mini M6 32GB` (또는 중고 `M4 32GB`) → `ZERA Omni` 비전 포함 100% 로컬화 |
