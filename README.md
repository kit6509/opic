# OPIc Themes Master

OPIc 영어 스피킹 스크립트 암기용 웹앱입니다. 70개 주제의 영어 스크립트와 한국어 해석을 함께 보며 음성(TTS)으로 듣고, 표시 모드(`전체` / `영어 가리기` / `한글 가리기`)와 카드별 `👁️ 살짝 보기`로 암기 연습을 할 수 있습니다. 외움 체크·암기 필터, 랜덤 뽑기, 연속 재생·반복·재생 속도, 검색을 지원하며 스크립트를 직접 추가·수정·삭제할 수 있습니다(브라우저 `localStorage`에 저장, `🔄 기본 목록 복원` 제공).

- 배포 주소: https://kit6509.github.io/opic/
- 원본(Netlify): https://opic-jw.netlify.app/

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 앱 전체(HTML·CSS·JS·기본 스크립트 70개 포함) |
| `manifest.json` | PWA 매니페스트 |
| `sw.js` | 오프라인 캐시용 서비스 워커 |
| `icon-192.png`, `icon-512.png` | 앱 아이콘 |
| `favicon.ico` | 파비콘 |

## 로컬에서 실행

```bash
python3 -m http.server 8000
```

그 다음 http://localhost:8000/ 을 엽니다. (서비스 워커·음성 재생은 `http://localhost` 또는 HTTPS에서 동작합니다.)
