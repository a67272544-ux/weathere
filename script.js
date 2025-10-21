// WeatherAPI.com API 키 - 실제 사용시에는 본인의 API 키로 교체하세요
const API_KEY = 'e46b79fae6844f98a6654211252110'; // WeatherAPI.com에서 발급받은 API 키를 입력하세요
const API_BASE_URL = 'https://api.weatherapi.com/v1/current.json';

// DOM 요소들
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const locationBtns = document.querySelectorAll('.location-btn');

// 날씨 정보 표시 요소들
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const date = document.getElementById('date');
const temp = document.getElementById('temp');
const weatherIcon = document.getElementById('weatherIcon');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const description = document.getElementById('description');
const errorMessage = document.getElementById('errorMessage');

// 날씨 아이콘 매핑
const weatherIcons = {
    'Sunny': 'fas fa-sun',
    'Clear': 'fas fa-moon',
    'Partly cloudy': 'fas fa-cloud-sun',
    'Cloudy': 'fas fa-cloud',
    'Overcast': 'fas fa-cloud',
    'Mist': 'fas fa-smog',
    'Fog': 'fas fa-smog',
    'Light rain': 'fas fa-cloud-rain',
    'Moderate rain': 'fas fa-cloud-rain',
    'Heavy rain': 'fas fa-cloud-showers-heavy',
    'Light snow': 'fas fa-snowflake',
    'Moderate snow': 'fas fa-snowflake',
    'Heavy snow': 'fas fa-snowflake',
    'Thunderstorm': 'fas fa-bolt',
    'default': 'fas fa-cloud'
};

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 검색 버튼 이벤트
    searchBtn.addEventListener('click', searchWeather);
    
    // 엔터키 이벤트
    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchWeather();
        }
    });
    
    // 위치 버튼 이벤트
    locationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const city = this.getAttribute('data-city');
            cityInput.value = city;
            searchWeather();
        });
    });
    
    // API 키 확인
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('API 키를 설정해주세요. WeatherAPI.com에서 발급받은 API 키를 script.js 파일의 API_KEY 변수에 입력하세요.');
    }
});

// 한글 도시명을 영어로 변환하는 매핑
const cityMapping = {
    '서울': 'Seoul',
    '부산': 'Busan',
    '대구': 'Daegu',
    '인천': 'Incheon',
    '광주': 'Gwangju',
    '대전': 'Daejeon',
    '울산': 'Ulsan',
    '세종': 'Sejong',
    '수원': 'Suwon',
    '성남': 'Seongnam',
    '고양': 'Goyang',
    '용인': 'Yongin',
    '부천': 'Bucheon',
    '안산': 'Ansan',
    '안양': 'Anyang',
    '평택': 'Pyeongtaek',
    '시흥': 'Siheung',
    '김포': 'Gimpo',
    '의정부': 'Uijeongbu',
    '광명': 'Gwangmyeong',
    '파주': 'Paju',
    '이천': 'Icheon',
    '오산': 'Osan',
    '하남': 'Hanam',
    '여주': 'Yeoju',
    '양평': 'Yangpyeong',
    '가평': 'Gapyeong',
    '연천': 'Yeoncheon',
    '포천': 'Pocheon',
    '동두천': 'Dongducheon',
    '의왕': 'Uiwang',
    '과천': 'Gwacheon',
    '구리': 'Guri',
    '남양주': 'Namyangju',
    '하남': 'Hanam',
    '도쿄': 'Tokyo',
    '오사카': 'Osaka',
    '교토': 'Kyoto',
    '요코하마': 'Yokohama',
    '나고야': 'Nagoya',
    '후쿠오카': 'Fukuoka',
    '삿포로': 'Sapporo',
    '센다이': 'Sendai',
    '고베': 'Kobe',
    '히로시마': 'Hiroshima',
    '뉴욕': 'New York',
    '로스앤젤레스': 'Los Angeles',
    '시카고': 'Chicago',
    '휴스턴': 'Houston',
    '피닉스': 'Phoenix',
    '필라델피아': 'Philadelphia',
    '샌안토니오': 'San Antonio',
    '샌디에이고': 'San Diego',
    '댈러스': 'Dallas',
    '샌호세': 'San Jose',
    '오스틴': 'Austin',
    '잭슨빌': 'Jacksonville',
    '포트워스': 'Fort Worth',
    '콜럼버스': 'Columbus',
    '샬럿': 'Charlotte',
    '샌프란시스코': 'San Francisco',
    '인디애나폴리스': 'Indianapolis',
    '시애틀': 'Seattle',
    '덴버': 'Denver',
    '워싱턴': 'Washington',
    '보스턴': 'Boston',
    '엘패소': 'El Paso',
    '내시빌': 'Nashville',
    '디트로이트': 'Detroit',
    '오클라호마시티': 'Oklahoma City',
    '포틀랜드': 'Portland',
    '라스베가스': 'Las Vegas',
    '루이빌': 'Louisville',
    '볼티모어': 'Baltimore',
    '밀워키': 'Milwaukee',
    '앨버커키': 'Albuquerque',
    '투손': 'Tucson',
    '프레즈노': 'Fresno',
    '메사': 'Mesa',
    '새크라멘토': 'Sacramento',
    '애틀랜타': 'Atlanta',
    '캔자스시티': 'Kansas City',
    '콜로라도스프링스': 'Colorado Springs',
    '마이애미': 'Miami',
    '롤리': 'Raleigh',
    '오마하': 'Omaha',
    '롱비치': 'Long Beach',
    '버지니아비치': 'Virginia Beach',
    '오클랜드': 'Oakland',
    '미니애폴리스': 'Minneapolis',
    '털사': 'Tulsa',
    '아칸소': 'Arlington',
    '뉴올리언스': 'New Orleans',
    '위치타': 'Wichita',
    '클리블랜드': 'Cleveland',
    '베이커스필드': 'Bakersfield',
    '템파': 'Tampa',
    '오로라': 'Aurora',
    '호놀룰루': 'Honolulu',
    '애너하임': 'Anaheim',
    '산타애나': 'Santa Ana',
    '코퍼스크리스티': 'Corpus Christi',
    '리버사이드': 'Riverside',
    '렉싱턴': 'Lexington',
    '스톡턴': 'Stockton',
    '헨더슨': 'Henderson',
    '세인트폴': 'Saint Paul',
    '세인트루이스': 'Saint Louis',
    '밀워키': 'Milwaukee',
    '뉴어크': 'Newark',
    '플래노': 'Plano',
    '링컨': 'Lincoln',
    '올랜도': 'Orlando',
    '라레도': 'Laredo',
    '솔트레이크시티': 'Salt Lake City',
    '저지시티': 'Jersey City',
    '체이니': 'Chandler',
    '포트세인트루시': 'Port St. Lucie',
    '헌츠빌': 'Huntsville',
    '포트워스': 'Fort Worth',
    '엘패소': 'El Paso',
    '런던': 'London',
    '파리': 'Paris',
    '베를린': 'Berlin',
    '마드리드': 'Madrid',
    '로마': 'Rome',
    '암스테르담': 'Amsterdam',
    '바르셀로나': 'Barcelona',
    '뮌헨': 'Munich',
    '밀라노': 'Milan',
    '프라하': 'Prague',
    '부다페스트': 'Budapest',
    '비엔나': 'Vienna',
    '바르샤바': 'Warsaw',
    '리스본': 'Lisbon',
    '스톡홀름': 'Stockholm',
    '코펜하겐': 'Copenhagen',
    '헬싱키': 'Helsinki',
    '오슬로': 'Oslo',
    '취리히': 'Zurich',
    '브뤼셀': 'Brussels',
    '아테네': 'Athens',
    '더블린': 'Dublin',
    '에든버러': 'Edinburgh',
    '글래스고': 'Glasgow',
    '맨체스터': 'Manchester',
    '버밍엄': 'Birmingham',
    '리버풀': 'Liverpool',
    '리즈': 'Leeds',
    '셰필드': 'Sheffield',
    '브리스톨': 'Bristol',
    '뉴캐슬': 'Newcastle',
    '노팅엄': 'Nottingham',
    '레스터': 'Leicester',
    '코번트리': 'Coventry',
    '브래드포드': 'Bradford',
    '카디프': 'Cardiff',
    '벨파스트': 'Belfast',
    '시드니': 'Sydney',
    '멜버른': 'Melbourne',
    '브리즈번': 'Brisbane',
    '퍼스': 'Perth',
    '애들레이드': 'Adelaide',
    '골드코스트': 'Gold Coast',
    '뉴캐슬': 'Newcastle',
    '울런공': 'Wollongong',
    '호바트': 'Hobart',
    '지롱': 'Geelong',
    '타운즈빌': 'Townsville',
    '케언스': 'Cairns',
    '토론토': 'Toronto',
    '몬트리올': 'Montreal',
    '밴쿠버': 'Vancouver',
    '캘거리': 'Calgary',
    '에드먼턴': 'Edmonton',
    '오타와': 'Ottawa',
    '위니펙': 'Winnipeg',
    '퀘벡': 'Quebec City',
    '해밀턴': 'Hamilton',
    '키치너': 'Kitchener',
    '런던': 'London',
    '빅토리아': 'Victoria',
    '핼리팩스': 'Halifax',
    '오샤와': 'Oshawa',
    '윈저': 'Windsor',
    '사스카툰': 'Saskatoon',
    '리자이나': 'Regina',
    '셰르브루크': 'Sherbrooke',
    '바리': 'Barrie',
    '켈로나': 'Kelowna',
    '애벗스포드': 'Abbotsford',
    '코퀴틀람': 'Coquitlam',
    '트로이': 'Troy',
    '화이트록': 'White Rock',
    '뉴웨스트민스터': 'New Westminster',
    '리치먼드': 'Richmond',
    '버너비': 'Burnaby',
    '서리': 'Surrey',
    '랭리': 'Langley',
    '델타': 'Delta',
    '노스밴쿠버': 'North Vancouver',
    '웨스트밴쿠버': 'West Vancouver',
    '포트무디': 'Port Moody',
    '포트코퀴틀람': 'Port Coquitlam',
    '피트메도우즈': 'Pitt Meadows',
    '메이플리지': 'Maple Ridge',
    '미션': 'Mission',
    '칠리왁': 'Chilliwack',
    '아가시즈': 'Agassiz',
    '홉': 'Hope',
    '메리트': 'Merritt',
    '캠룹스': 'Kamloops',
    '버논': 'Vernon',
    '펜틱턴': 'Penticton',
    '서머랜드': 'Summerland',
    '올리버': 'Oliver',
    '오소요스': 'Osoyoos',
    '그랜드포크스': 'Grand Forks',
    '크레스톤': 'Creston',
    '넬슨': 'Nelson',
    '트레일': 'Trail',
    '로스랜드': 'Rossland',
    '캐슬가': 'Castlegar',
    '그랜드포크스': 'Grand Forks',
    '크레스톤': 'Creston',
    '넬슨': 'Nelson',
    '트레일': 'Trail',
    '로스랜드': 'Rossland',
    '캐슬가': 'Castlegar'
};

// 한글 도시명을 영어로 변환하는 함수
function translateCityName(cityName) {
    // 한글이 포함되어 있는지 확인
    const hasKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(cityName);
    
    if (hasKorean) {
        // 한글 도시명을 영어로 변환
        const translatedCity = cityMapping[cityName];
        if (translatedCity) {
            return translatedCity;
        } else {
            // 매핑에 없는 한글 도시명인 경우 원본 반환
            return cityName;
        }
    }
    
    return cityName;
}

// 날씨 검색 함수
async function searchWeather() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('도시명을 입력해주세요.');
        return;
    }
    
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('API 키를 설정해주세요.');
        return;
    }
    
    showLoading();
    hideError();
    hideWeatherCard();
    
    try {
        // 한글 도시명을 영어로 변환
        const translatedCity = translateCityName(city);
        console.log(`검색 도시: ${city} -> ${translatedCity}`);
        
        const weatherData = await fetchWeatherData(translatedCity);
        displayWeather(weatherData);
    } catch (err) {
        console.error('날씨 데이터 가져오기 실패:', err);
        showError('날씨 정보를 가져올 수 없습니다. 도시명을 확인해주세요.');
    }
}

// API에서 날씨 데이터 가져오기
async function fetchWeatherData(city) {
    const url = `${API_BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        if (response.status === 400) {
            throw new Error('잘못된 요청입니다. 도시명을 확인해주세요.');
        } else if (response.status === 401) {
            throw new Error('API 키가 유효하지 않습니다.');
        } else if (response.status === 403) {
            throw new Error('API 사용량을 초과했습니다.');
        } else {
            throw new Error(`HTTP 오류: ${response.status}`);
        }
    }
    
    const data = await response.json();
    
    if (data.error) {
        throw new Error(data.error.message);
    }
    
    return data;
}

// 날씨 정보 표시
function displayWeather(data) {
    const { location, current } = data;
    
    // 기본 정보
    cityName.textContent = location.name;
    country.textContent = `${location.country}`;
    date.textContent = new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
    
    // 온도
    temp.textContent = Math.round(current.temp_c);
    
    // 날씨 아이콘
    const iconClass = weatherIcons[current.condition.text] || weatherIcons.default;
    weatherIcon.className = iconClass;
    
    // 상세 정보
    feelsLike.textContent = `${Math.round(current.feelslike_c)}°C`;
    humidity.textContent = `${current.humidity}%`;
    windSpeed.textContent = `${current.wind_kph} km/h`;
    pressure.textContent = `${current.pressure_mb} mb`;
    description.textContent = current.condition.text;
    
    // 카드 표시
    showWeatherCard();
    hideLoading();
}

// UI 상태 관리 함수들
function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showWeatherCard() {
    weatherCard.style.display = 'block';
}

function hideWeatherCard() {
    weatherCard.style.display = 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    error.style.display = 'block';
    hideLoading();
    hideWeatherCard();
}

function hideError() {
    error.style.display = 'none';
}

// 현재 위치 기반 날씨 (선택사항)
function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async function(position) {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                const location = `${lat},${lon}`;
                
                try {
                    const weatherData = await fetchWeatherData(location);
                    displayWeather(weatherData);
                } catch (err) {
                    showError('현재 위치의 날씨 정보를 가져올 수 없습니다.');
                }
            },
            function(error) {
                console.error('위치 정보를 가져올 수 없습니다:', error);
                showError('위치 정보에 접근할 수 없습니다.');
            }
        );
    } else {
        showError('이 브라우저는 위치 정보를 지원하지 않습니다.');
    }
}

// 유틸리티 함수들
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
}

function getWeatherIconClass(condition) {
    const conditionText = condition.toLowerCase();
    
    if (conditionText.includes('sun') || conditionText.includes('clear')) {
        return 'fas fa-sun';
    } else if (conditionText.includes('cloud')) {
        return 'fas fa-cloud';
    } else if (conditionText.includes('rain')) {
        return 'fas fa-cloud-rain';
    } else if (conditionText.includes('snow')) {
        return 'fas fa-snowflake';
    } else if (conditionText.includes('thunder')) {
        return 'fas fa-bolt';
    } else if (conditionText.includes('mist') || conditionText.includes('fog')) {
        return 'fas fa-smog';
    } else {
        return 'fas fa-cloud';
    }
}

// 에러 처리 개선
window.addEventListener('unhandledrejection', function(event) {
    console.error('처리되지 않은 Promise 거부:', event.reason);
    showError('예상치 못한 오류가 발생했습니다.');
});

// 네트워크 상태 확인
window.addEventListener('online', function() {
    console.log('네트워크 연결됨');
});

window.addEventListener('offline', function() {
    showError('인터넷 연결을 확인해주세요.');
});
