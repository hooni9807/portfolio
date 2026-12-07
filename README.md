# 김세훈 포트폴리오

**보이지 않는 것은 읽어 주고, 보여선 안 되는 것은 가립니다.**

시각장애인의 일상(화장, 장보기, 옷 고르기, 식사, 음료 고르기)을 음성·OCR·비전 AI로 돕는 서비스와, 문서 속 개인정보가 빠짐없이 가려졌는지 검증하는 도구, 홈캠 영상으로 반려견의 하루를 돌아보는 웹앱을 만든 AI 개발자 김세훈의 포트폴리오입니다.

### [사이트 열기 → hooni9807.github.io/portfolio](https://hooni9807.github.io/portfolio/)


> 2026-11-18 ~ 2026-11-30 · 커밋 31개 · 1인 개발 (Claude Code와 함께)

---

## 프로젝트 11개

최신순입니다. 이름을 누르면 사이트의 해당 설명으로 바로 이동합니다.

### 읽어 주기: 시각장애인 보조 AI

| 기간 | 프로젝트 | 핵심 기술 | 사이트에서 볼 수 있는 것 |
|---|---|---|---|
| 2026.11&nbsp;~&nbsp;2026.12 | [손끝옷장](https://hooni9807.github.io/portfolio/#closet) · 말과 사진으로 등록하는 음성 옷장 도우미 | Gemma 4, GPT API, 기상청 API | 55초 실행 영상과 장면 설명 |
| 2026.11&nbsp;~&nbsp;2026.12 | [What Is This?](https://hooni9807.github.io/portfolio/#whatisthis) · 손끝이 가리킨 음료를 읽어 주는 모바일 웹 | MediaPipe, PaddleOCR, DINOv2 | 실제 테스트 장면으로 만든 동작 시연(손 인식 → OCR → 음성 안내), 소리한상과 비교 |
| 2026.11&nbsp;~&nbsp;2026.12 | [소리한상](https://hooni9807.github.io/portfolio/#sorihansang) · 가리킨 반찬과 옮겨진 반찬을 알려 주는 식사 안내 | Gemma 4, MediaPipe | 48초 시연 영상과 장면 설명, 인식 상자·안내 문장 동작 시연, What Is This?와 비교 |
| 2025.09&nbsp;~&nbsp;2025.12 | [편하CU](https://hooni9807.github.io/portfolio/#pyeonhacu) · 편의점 행사 상품 음성 안내 앱 | OCR, Gemma3, Android | 프로젝트 시트 |
| 2025.03&nbsp;~&nbsp;2025.07 | [뷰티프렌즈](https://hooni9807.github.io/portfolio/#beautyfriends) · 메이크업 도우미 | Gemma3, OpenCV | 프로젝트 시트 |

### 가리기: 문서 비식별 검증 (인턴십 · 지란지교 1연구소 AI연구팀)

| 기간 | 프로젝트 | 핵심 기술 | 사이트에서 볼 수 있는 것 |
|---|---|---|---|
| 2026.11&nbsp;~&nbsp;2026.12 | [Crawling-Document-Data](https://hooni9807.github.io/portfolio/#cdd) · 공공데이터포털·부처 보도자료에서 실제 공공문서를 모으는 수집기 | Playwright, pytest, 공공데이터 API | 수집 과정 동작 시연과 실제 수집기 화면 |
| 2026.11&nbsp;~&nbsp;2026.12 | [Nearest AutoClick](https://hooni9807.github.io/portfolio/#macro) · k-NN으로 화면을 보정하는 클릭 매크로 | k-NN, OpenCV ORB·RANSAC | 기록 → 기울어진 사진 보정 → k-NN 기준 고르기 → 안전 정지 → 학습 동작 시연 |
| 2026.09&nbsp;~&nbsp;2026.12 | [Auto-Test-Program](https://hooni9807.github.io/portfolio/#deid) · 시험 문서 생성과 마스킹 회귀 테스트 | Python, Docker, FastAPI | 마스킹 전후 애니메이션, 웹 콘솔 미리보기 |

### 그 밖의 프로젝트

| 기간 | 프로젝트 | 핵심 기술 | 사이트에서 볼 수 있는 것 |
|---|---|---|---|
| 2026.11&nbsp;~&nbsp;2026.12 | [PawDay](https://hooni9807.github.io/portfolio/#pawday) · 홈캠 영상으로 반려견의 하루를 기록하고 돌아보는 웹앱 | Gemma 4, Workers AI(DETR), Firebase, Web Audio, ONNX Runtime Web, MediaRecorder, NAVER Maps, Kakao Local | 테스트 1(정면 35초) ↔ 테스트 2(천장 광각 45초)를 버튼으로 바꾸면 영상·움직임·소리 분석·요약 수치가 함께 바뀌는 동작 시연<br>테스트 1: 이름표 추적 → 장면 타임라인 → AI 장면 체크 12개 → 짖음·낑낑거림 감지 → AI 상담<br>테스트 2 모션 리플레이: 0.5초 간격 이름표·동선 지도·속도(편집 경계에서 끊김) → 소리 파형에서 짖음·낑낑거림만 골라냄, 소리 켜기 → 화질별(원본·240p·압축·야간) 채점 결과<br>포디 핸즈프리 음성 도우미: 실제 패널 화면 위 대기 → 듣기 → 생각 → 말하기<br>아래 단독 영역 · 테스트 3 다침 신호(20초): 실제 영상 위 상처·핏방울 고리와 장면별 🩹 상처·💧 출혈·🦵 절뚝거림 의심 표시<br>최신: 시각장애 보호자용 음성 이동·단축키·고대비, 날짜별 기록 달력과 다침 경고(포디 “!” 말풍선), 말로 쓰는 하루 일기, 관찰실 날짜 달력·업로드 한도 음성 안내, 소중한 순간 주제별 하이라이트 영상·내레이션<br>🆕 12-07: 메뉴를 사용 흐름(담기·분석 → 기록 보기 → 돌봄 → 응급) 순서로 재배치, 영상 담기(파일·웹캠·실시간 녹화·자동 녹화), 영상 없이 관절 좌표로 다른 기기에서 동작 재생, 분석 진행률·남은 시간, 화면 위 튜토리얼, 밤 24시 병원 우선·진료용 요약<br>가까운 동물병원 동작 시연: GPS로 찾기 → 지도에 도보 경로 → 실시간 음성 길안내(남은 거리 갱신) → 도착·전화. 실제 앱은 카카오 로컬(병원·전화번호)·네이버 지도·Directions 5, 말로 모든 기능 실행 |
| 2026.03&nbsp;~&nbsp;2026.06 | [모르는거없쌤](https://hooni9807.github.io/portfolio/#aitutor) · RAG 기반 AI 튜터 | LangChain RAG, Pinecone, FastAPI | 프로젝트 시트 |
| 2024.09&nbsp;~&nbsp;2025.02 | [레포트메이트](https://hooni9807.github.io/portfolio/#reportmate) · LLM 자료 조사 협업 플랫폼 | FastAPI, React, YJS, Electron | 프로젝트 시트 |

---

## 이 페이지를 만든 방식

- **한 파일:** `index.html` 하나와 `assets/`뿐입니다. 빌드 없이 GitHub Pages로 바로 배포됩니다.
- **데이터와 화면 분리:** 프로젝트 내용은 페이지 안의 `projects` 배열에 시간순으로 적고, 화면에는 최신순으로 그립니다.
- **실제 동작을 먼저:** 실제 화면 위에서 커서·말풍선을 움직이는 동작 시연(CDD·NAC 등)과, 실제 영상의 인식 위치·정답 구간·소리 시간표로 자바스크립트가 다시 그리는 시연(PawDay)과 함께, 시연 영상은 실제 녹화에서 필요한 부분만 잘라 2~3MB로 줄였고, 소리 없이 반복 재생하며 지금 장면을 영상 위에 보여 줍니다.
- **직접 그린 예시는 밝힘:** 개인정보·내부 화면을 쓸 수 없는 곳은 가짜 데이터로 다시 그렸고, 캡션에 그렇게 적었습니다. 숫자는 모두 실제 측정값입니다.
- **접근성:** 그림마다 대체 텍스트, 키보드로 여닫는 접이식 항목과 크게 보기 창, 보이는 포커스 표시, "동작 줄이기" 설정이면 자동 재생과 애니메이션을 멈춥니다. 휴대폰 375px에서도 가로로 넘치지 않습니다.

### 디자인 기준

| 문서 | 내용 |
|---|---|
| [PRODUCT.md](PRODUCT.md) | 보는 사람, 목적, 지켜야 할 규칙 (실존 인물·게임 제외, 내부 정보·개인정보 제외, 실제 측정값만) |
| [DESIGN.md](DESIGN.md) | 색, 글꼴, 배치, 부품 기준. 노란 형광펜은 "읽어 주기", 검은 막대는 "가리기"에만 씁니다 |

---

## 파일 구조

```
index.html          페이지 전체 (스타일, 프로젝트 데이터, 동작)
assets/             프로젝트 시트, 시연 영상·포스터, 스크린샷
PRODUCT.md          페이지 목적과 규칙
DESIGN.md           디자인 기준
```

## 내 컴퓨터에서 보기

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다.

## 프로젝트 추가하기

1. `index.html`의 `projects` 배열 맨 끝에 같은 모양의 항목을 넣습니다(시간순). 화면에는 자동으로 맨 위에 나옵니다.
2. 그림은 `assets/`에 webp로, 영상은 mp4(가능하면 3MB 이하)로 넣습니다.
3. [DESIGN.md](DESIGN.md)의 배지 색과 세 칸 구조를 따릅니다.
4. 프로필 README([hooni9807/hooni9807](https://github.com/hooni9807/hooni9807))의 프로젝트 표도 함께 고칩니다.
