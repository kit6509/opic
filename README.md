# OPIc Themes Master

OPIc 영어 스피킹 스크립트 암기용 웹앱입니다. 70개 주제의 영어 스크립트와 한국어 해석을 함께 보며 음성(TTS)으로 듣고, 표시 모드(`전체` / `영어 가리기` / `한글 가리기`)와 카드별 `👁️ 살짝 보기`로 암기 연습을 할 수 있습니다. 외움 체크·암기 필터, 랜덤 뽑기, 연속 재생·반복·재생 속도, 검색을 지원하며 스크립트를 직접 추가·수정·삭제할 수 있습니다(브라우저 `localStorage`에 저장, `🔄 기본 목록 복원` 제공).

## 🎯 검사하기 · AI 말하기 평가

- `🎯 검사하기`: ✅ 외움 체크한 주제 중 랜덤 1개를 뽑아 말하기 검사 모달을 엽니다. 한국어 해석 보기/가리기, `🎲 다른 문제` 재추첨을 지원합니다.
- `🎤 말하기 시작`: `MediaRecorder`로 음성을 녹음하고 `SpeechRecognition(en-US)`으로 실시간 인식 텍스트를 표시합니다. `⏹ 녹음 끝 & AI 채점`을 누르면 Gemini AI가 평가합니다.
- **🤖 Gemini AI 정밀 평가**: `⚙️ AI 설정` 또는 검사 모달 상단의 `🤖 AI 정밀 채점 켜기`에서 본인 Gemini API 키를 입력하면 `localStorage('opic_gemini_key')`에만 저장되고, Gemini REST API(`gemini-3.5-flash-lite`)에 오디오(또는 인식 텍스트)와 참고 스크립트(예시 답안)를 보내 **점수(0~100) · 예상 OPIc 등급 · 잘한 점 · 고칠 점 · 빠진 내용**을 받아 표시합니다. Gemini API 키가 없으면 키를 먼저 입력하도록 안내하며, API 호출 실패 시에는 명확한 오류 메시지만 표시합니다. 키 발급: https://aistudio.google.com/apikey (API 키는 코드에 하드코딩되어 있지 않습니다.)

- 배포 주소: https://kit6509.github.io/opic/
- 원본(Netlify): https://opic-jw.netlify.app/

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 앱 전체(HTML·CSS·JS·기본 스크립트 70개 포함) |
| `manifest.json` | PWA 매니페스트 |
| `sw.js` | 네트워크 우선 + 오프라인 캐시 서비스 워커 (`opic-v11`) |
| `icon-192.png`, `icon-512.png` | 앱 아이콘 |
| `favicon.ico` | 파비콘 |

## 로컬에서 실행

```bash
python3 -m http.server 8000
```

그 다음 http://localhost:8000/ 을 엽니다. (서비스 워커·음성 재생은 `http://localhost` 또는 HTTPS에서 동작합니다.)
