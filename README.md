# Todo App

React + Vite로 만든 할 일 관리 앱입니다.

## 기능

- **할 일 추가** — 입력창에 텍스트 입력 후 추가 버튼 클릭
- **완료 체크** — 체크박스로 완료 여부 토글
- **수정** — 수정 버튼 클릭 또는 텍스트 더블클릭으로 인라인 편집
- **삭제** — 삭제 버튼으로 항목 제거
- **필터링** — 전체 / 미완료 / 완료 탭으로 목록 필터
- **통계** — 전체 · 미완료 · 완료 개수 실시간 표시

## 기술 스택

| 항목 | 내용 |
|------|------|
| 프레임워크 | React 19 |
| 빌드 도구 | Vite 8 |
| 데이터 저장 | localStorage (Supabase 전환 준비 완료) |
| 배포 | Vercel |

## 시작하기

```bash
npm install
npm run dev
```

빌드:

```bash
npm run build
```

## 프로젝트 구조

```
src/
├── components/
│   ├── TodoInput.jsx    # 할 일 입력 폼
│   ├── TodoItem.jsx     # 개별 할 일 항목 (수정/삭제/토글)
│   ├── TodoList.jsx     # 할 일 목록
│   └── TodoFilter.jsx   # 전체/미완료/완료 필터 탭
├── hooks/
│   └── useTodos.js      # 할 일 CRUD 상태 관리
├── services/
│   └── todoService.js   # 데이터 레이어 (localStorage / Supabase 교체 가능)
└── App.jsx
```

## Supabase 연동

`src/services/todoService.js` 파일만 교체하면 Supabase로 전환할 수 있습니다. 파일 하단에 전환 예시 코드가 주석으로 포함되어 있습니다.
