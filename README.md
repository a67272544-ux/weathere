# 날씨 앱 - WeatherAPI.com 연동

WeatherAPI.com을 사용하여 실시간 날씨 정보를 보여주는 웹 애플리케이션입니다.

## 🚀 기능

- **실시간 날씨 정보**: 현재 온도, 체감온도, 습도, 풍속, 기압 등
- **다양한 도시 검색**: 전 세계 모든 도시의 날씨 정보 조회
- **빠른 접근**: 주요 도시 버튼으로 원클릭 검색
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화
- **모던한 UI**: 그라데이션과 글래스모피즘 디자인

## 📁 파일 구조

```
weather/
├── index.html          # 메인 HTML 파일
├── style.css           # 스타일시트
├── script.js           # JavaScript 로직
└── README.md           # 프로젝트 설명서
```

## 🛠️ 설치 및 사용법

### 1. API 키 발급
1. [WeatherAPI.com](https://www.weatherapi.com/)에 가입
2. 무료 API 키 발급 (월 1,000,000 요청까지 무료)
3. `script.js` 파일의 `API_KEY` 변수에 발급받은 키 입력

```javascript
const API_KEY = 'YOUR_API_KEY_HERE'; // 여기에 실제 API 키 입력
```

### 2. 실행
1. 모든 파일을 같은 폴더에 저장
2. `index.html` 파일을 웹 브라우저에서 열기
3. 도시명을 입력하고 검색

## 🎨 주요 기능

### 검색 기능
- 도시명으로 검색 (예: Seoul, Tokyo, New York)
- 엔터키로 빠른 검색
- 주요 도시 원클릭 버튼

### 날씨 정보
- 현재 온도 및 체감온도
- 습도, 풍속, 기압
- 날씨 상태 및 아이콘
- 위치 및 날짜 정보

### UI/UX
- 반응형 디자인
- 로딩 애니메이션
- 에러 처리
- 모던한 글래스모피즘 디자인

## 🌐 지원 브라우저

- Chrome (권장)
- Firefox
- Safari
- Edge

## 📱 반응형 지원

- **데스크톱**: 1200px 이상
- **태블릿**: 768px - 1199px
- **모바일**: 767px 이하

## 🔧 커스터마이징

### 색상 변경
`style.css` 파일에서 CSS 변수를 수정하여 색상을 변경할 수 있습니다.

### 추가 도시 버튼
`index.html`의 location-buttons 섹션에 새로운 버튼을 추가하세요.

```html
<button class="location-btn" data-city="Paris">파리</button>
```

## 🐛 문제 해결

### API 키 오류
- API 키가 올바르게 설정되었는지 확인
- WeatherAPI.com에서 API 키 상태 확인

### 네트워크 오류
- 인터넷 연결 상태 확인
- CORS 정책 확인 (로컬 파일 실행시)

### 도시명 오류
- 영어 도시명 사용 권장
- 정확한 철자 확인

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여

버그 리포트나 기능 제안은 언제든 환영합니다!

---

**Powered by [WeatherAPI.com](https://www.weatherapi.com/)**
