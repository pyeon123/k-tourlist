const phraseCategories = {
    airport: [
        { ko: "입국 심사", en: "Immigration", rom: "ip-guk-sim-sa" },
        { ko: "수화물", en: "Baggage", rom: "su-hwa-mul" },
        { ko: "탑승구", en: "Boarding gate", rom: "tap-seung-gu" },
        { ko: "출발", en: "Departure", rom: "chul-bal" },
        { ko: "도착", en: "Arrival", rom: "do-chak" },
        { ko: "비행기", en: "Airplane", rom: "bi-haeng-gi" },
        { ko: "환전", en: "Currency exchange", rom: "hwan-jeon" },
        { ko: "세관 신고", en: "Customs declaration", rom: "se-gwan-sin-go" },
        { ko: "여권", en: "Passport", rom: "yeo-gwon" },
        { ko: "비자", en: "Visa", rom: "bi-ja" },
        { ko: "출국 심사", en: "Departure immigration", rom: "chul-guk-sim-sa" },
        { ko: "세관", en: "Customs", rom: "se-gwan" },
        { ko: "비행기 시간", en: "Flight time", rom: "bi-haeng-gi-si-gan" },
        { ko: "탑승권", en: "Boarding pass", rom: "tap-seung-gwon" },
        { ko: "면세점", en: "Duty-free shop", rom: "myeon-se-jeom" },
        { ko: "국제선", en: "International flight", rom: "guk-je-seon" },
        { ko: "국내선", en: "Domestic flight", rom: "guk-nae-seon" },
        { ko: "도착 게이트", en: "Arrival gate", rom: "do-chak-ge-i-teu" },
        { ko: "수화물 찾는 곳", en: "Baggage claim", rom: "su-hwa-mul-chat-neun-got" },
        { ko: "연결편", en: "Connecting flight", rom: "yeon-gye-le-pyeon" },
        { ko: "이륙", en: "Takeoff", rom: "i-ryuk" },
        { ko: "착륙", en: "Landing", rom: "chak-ryuk" },
        { ko: "좌석", en: "Seat", rom: "jwa-seok" },
        { ko: "창가 좌석", en: "Window seat", rom: "chang-ga-jwa-seok" },
        { ko: "통로 좌석", en: "Aisle seat", rom: "tong-ro-jwa-seok" },
        { ko: "공항 버스", en: "Airport bus", rom: "gong-hang-beo-seu" },
        { ko: "세관 검사", en: "Customs inspection", rom: "se-gwan-geom-sa" },
        { ko: "탑승 시간", en: "Boarding time", rom: "tap-seung-si-gan" },
        { ko: "비행기 표", en: "Airplane ticket", rom: "bi-haeng-gi-pyo" },
        { ko: "수화물 초과", en: "Excess baggage", rom: "su-hwa-mul-cho-gwa" }
    ],
    restaurant: [
        { ko: "메뉴판", en: "Menu", rom: "me-nyu-pan" },
        { ko: "주문", en: "Order", rom: "ju-mun" },
        { ko: "물 주세요", en: "Water, please", rom: "mul-ju-se-yo" },
        { ko: "계산서 주세요", en: "Bill, please", rom: "gye-san-seo-ju-se-yo" },
        { ko: "맛있어요", en: "It's delicious", rom: "ma-si-sseo-yo" },
        { ko: "잘 먹겠습니다", en: "I will eat well (before meal)", rom: "jal-meok-get-seum-ni-da" },
        { ko: "잘 먹었습니다", en: "I ate well (after meal)", rom: "jal-meok-eot-seum-ni-da" },
        { ko: "이거 주세요", en: "This one, please", rom: "i-geo-ju-se-yo" },
        { ko: "포장해 주세요", en: "Please pack it to go", rom: "po-jang-hae-ju-se-yo" },
        { ko: "이거 얼마예요", en: "How much is this?", rom: "i-geo-eol-ma-ye-yo" },
        { ko: "추천 메뉴", en: "Recommended menu", rom: "chu-cheon-me-nyu" },
        { ko: "얼음물", en: "Ice water", rom: "eo-reum-mul" },
        { ko: "소주", en: "Soju", rom: "so-ju" },
        { ko: "맥주", en: "Beer", rom: "maek-ju" },
        { ko: "밥", en: "Rice", rom: "bap" },
        { ko: "반찬", en: "Side dishes", rom: "ban-chan" },
        { ko: "맛없어요", en: "It's not delicious", rom: "ma-seop-seo-yo" },
        { ko: "매워요", en: "It's spicy", rom: "mae-wo-yo" },
        { ko: "짜요", en: "It's salty", rom: "jja-yo" },
        { ko: "싱거워요", en: "It's bland", rom: "sing-geo-wo-yo" },
        { ko: "숟가락", en: "Spoon", rom: "sut-ga-rak" },
        { ko: "젓가락", en: "Chopsticks", rom: "jeot-ga-rak" },
        { ko: "음료수", en: "Beverage", rom: "eum-ryo-su" },
        { ko: "고기", en: "Meat", rom: "go-gi" },
        { ko: "야채", en: "Vegetable", rom: "ya-chae" },
        { ko: "밥 더 주세요", en: "More rice, please", rom: "bap-deo-ju-se-yo" },
        { ko: "혼자 왔어요", en: "I'm alone", rom: "hon-ja-wa-sseo-yo" },
        { ko: "둘이요", en: "Two people", rom: "du-ri-yo" },
        { ko: "계산은 따로 할게요", en: "We'll pay separately", rom: "gye-san-eun-tta-ro-hal-ge-yo" },
        { ko: "예약했어요", en: "I have a reservation", rom: "ye-yak-hae-sseo-yo" }
    ],
    tourist_spot: [
        { ko: "사진 찍어 주세요", en: "Please take a picture", rom: "sa-jin-jji-geo-ju-se-yo" },
        { ko: "입장료", en: "Entrance fee", rom: "ip-jang-ryo" },
        { ko: "지도", en: "Map", rom: "ji-do" },
        { ko: "관광지", en: "Tourist spot", rom: "gwan-gwang-ji" },
        { ko: "경치", en: "Scenery", rom: "gyeong-chi" },
        { ko: "기념품", en: "Souvenir", rom: "gi-nyeom-pum" },
        { ko: "박물관", en: "Museum", rom: "bang-mul-gwan" },
        { ko: "어디에 가고 싶어요?", en: "Where do you want to go?", rom: "eo-di-e-ga-go-si-peo-yo" },
        { ko: "어디가 좋아요?", en: "What place is good?", rom: "eo-di-ga-jo-a-yo" },
        { ko: "다음에 또 올게요", en: "I'll come again next time", rom: "da-eum-e-tto-ol-ge-yo" },
        { ko: "입장 시간", en: "Opening hours", rom: "ip-jang-si-gan" },
        { ko: "폐장 시간", en: "Closing hours", rom: "pye-jang-si-gan" },
        { ko: "전통 시장", en: "Traditional market", rom: "jeon-tong-si-jang" },
        { ko: "고궁", en: "Ancient palace", rom: "go-gung" },
        { ko: "한옥 마을", en: "Hanok village", rom: "ha-nok-ma-eul" },
        { ko: "전망대", en: "Observatory", rom: "jeon-mang-dae" },
        { ko: "기념 사진", en: "Souvenir photo", rom: "gi-nyeom-sa-jin" },
        { ko: "화장실이 어디예요?", en: "Where is the restroom?", rom: "hwa-jang-sil-i-eo-di-ye-yo" },
        { ko: "여기서 제일 유명한 곳이 어디예요?", en: "What is the most famous place here?", rom: "yeo-gi-seo-je-il-yu-myeong-han-got-i-eo-di-ye-yo" },
        { ko: "입장권 두 장 주세요", en: "Two entrance tickets, please", rom: "ip-jang-gwon-du-jang-ju-se-yo" },
        { ko: "유적지", en: "Historical site", rom: "yu-jeok-ji" },
        { ko: "성", en: "Castle/Fortress", rom: "seong" },
        { ko: "야경", en: "Night view", rom: "ya-gyeong" },
        { ko: "관광객", en: "Tourist", rom: "gwan-gwang-gaek" },
        { ko: "가이드", en: "Guide", rom: "ga-i-deu" },
        { ko: "여기에 오고 싶었어요", en: "I wanted to come here", rom: "yeo-gi-e-o-go-si-peo-sseo-yo" },
        { ko: "줄을 서세요", en: "Please stand in line", rom: "jul-eul-seo-se-yo" },
        { ko: "단체 여행", en: "Group tour", rom: "dan-che-yeo-haeng" },
        { ko: "개인 여행", en: "Individual travel", rom: "gae-in-yeo-haeng" },
        { ko: "여행 코스", en: "Travel course", rom: "yeo-haeng-ko-seu" }
    ],
    directions: [
        { ko: "여기서 멀어요?", en: "Is it far from here?", rom: "yeo-gi-seo-meo-reo-yo" },
        { ko: "직진", en: "Go straight", rom: "jik-jin" },
        { ko: "왼쪽", en: "Left", rom: "wen-jjok" },
        { ko: "오른쪽", en: "Right", rom: "o-reun-jjok" },
        { ko: "...으로 가주세요", en: "Please go to...", rom: "...eu-ro-ga-ju-se-yo" },
        { ko: "이 지도에 표시해 주세요", en: "Please mark it on this map", rom: "i-ji-do-e-pyo-si-hae-ju-se-yo" },
        { ko: "버스", en: "Bus", rom: "beo-seu" },
        { ko: "지하철", en: "Subway", rom: "ji-ha-cheol" },
        { ko: "택시", en: "Taxi", rom: "taek-si" },
        { ko: "여기서 내려 주세요", en: "Please drop me off here", rom: "yeo-gi-seo-nae-ryeo-ju-se-yo" },
        { ko: "왼쪽으로 가세요", en: "Go left", rom: "wen-jjok-eu-ro-ga-se-yo" },
        { ko: "오른쪽으로 가세요", en: "Go right", rom: "o-reun-jjok-eu-ro-ga-se-yo" },
        { ko: "이쪽으로 오세요", en: "Come this way", rom: "i-jjok-eu-ro-o-se-yo" },
        { ko: "저쪽으로 가세요", en: "Go that way", rom: "jeo-jjok-eu-ro-ga-se-yo" },
        { ko: "여기서 가까워요?", en: "Is it close from here?", rom: "yeo-gi-seo-ga-kka-wo-yo" },
        { ko: "이 근처에 은행 있어요?", en: "Is there a bank near here?", rom: "i-geun-cheo-e-eun-haeng-i-sseo-yo" },
        { ko: "역이 어디예요?", en: "Where is the station?", rom: "yeok-i-eo-di-ye-yo" },
        { ko: "버스는 어디에서 타요?", en: "Where do I take the bus?", rom: "beo-seu-neun-eo-di-e-seo-ta-yo" },
        { ko: "택시 좀 불러 주세요", en: "Please call a taxi", rom: "taek-si-jom-bul-leo-ju-se-yo" },
        { ko: "도보로 몇 분 걸려요?", en: "How many minutes does it take to walk?", rom: "do-bo-ro-myeot-bun-geol-lyeo-yo" },
        { ko: "길을 건너다", en: "Cross the road", rom: "gil-eul-geon-neo-da" },
        { ko: "횡단보도", en: "Crosswalk", rom: "hoeng-dan-bo-do" },
        { ko: "버스 정류장", en: "Bus stop", rom: "beo-seu-jeong-ryu-jang" },
        { ko: "지하철역", en: "Subway station", rom: "ji-ha-cheol-yeok" },
        { ko: "택시 승강장", en: "Taxi stand", rom: "taek-si-seung-gang-jang" },
        { ko: "가장 빠른 길", en: "The fastest way", rom: "ga-jang-ppa-reun-gil" },
        { ko: "길을 잃었어요", en: "I am lost", rom: "gi-reul-i-reo-sseo-yo" },
        { ko: "지도 앱", en: "Map app", rom: "ji-do-aep" },
        { ko: "다음 정류장", en: "Next stop", rom: "da-eum-jeong-ryu-jang" },
        { ko: "여기서 멀지 않아요", en: "It's not far from here", rom: "yeo-gi-seo-meol-ji-a-na-yo" }
    ],
    hotel: [
        { ko: "예약", en: "Reservation", rom: "ye-yak" },
        { ko: "체크인", en: "Check-in", rom: "che-keu-in" },
        { ko: "방 키", en: "Room key", rom: "bang-ki" },
        { ko: "빈 방 있나요?", en: "Do you have any empty rooms?", rom: "bin-bang-i-nna-yo" },
        { ko: "방 번호", en: "Room number", rom: "bang-beon-ho" },
        { ko: "와이파이", en: "Wi-Fi", rom: "wa-i-pa-i" },
        { ko: "조식", en: "Breakfast", rom: "jo-sik" },
        { ko: "체크아웃", en: "Check-out", rom: "che-keu-a-ut" },
        { ko: "짐", en: "Luggage", rom: "jim" },
        { ko: "수건", en: "Towel", rom: "su-geon" },
        { ko: "방을 예약했어요", en: "I have a room reservation", rom: "bang-eul-ye-yak-hae-sseo-yo" },
        { ko: "몇 박 예약했어요?", en: "How many nights did you reserve?", rom: "myeot-bak-ye-yak-hae-sseo-yo" },
        { ko: "방에 문제가 있어요", en: "There is a problem with the room", rom: "bang-e-mun-je-ga-i-sseo-yo" },
        { ko: "청소해 주세요", en: "Please clean the room", rom: "cheong-so-hae-ju-se-yo" },
        { ko: "추가 수건 주세요", en: "Please give me an extra towel", rom: "chu-ga-su-geon-ju-se-yo" },
        { ko: "모닝콜 부탁해요", en: "Please give me a wake-up call", rom: "mo-ning-kol-bu-tak-hae-yo" },
        { ko: "체크아웃 시간은 몇 시예요?", en: "What time is check-out?", rom: "che-keu-a-ut-si-gan-eun-myeot-si-ye-yo" },
        { ko: "조식 포함인가요?", en: "Is breakfast included?", rom: "jo-sik-po-ham-in-ga-yo" },
        { ko: "수영장은 몇 층에 있어요?", en: "Which floor is the swimming pool on?", rom: "su-yeong-jang-eun-myeot-cheung-e-i-sseo-yo" },
        { ko: "방이 너무 더워요", en: "The room is too hot", rom: "bang-i-neo-mu-deo-wo-yo" },
        { ko: "방에 에어컨이 안 나와요", en: "The air conditioner in the room doesn't work", rom: "bang-e-e-eo-keon-i-an-na-wa-yo" },
        { ko: "침대", en: "Bed", rom: "chim-dae" },
        { ko: "싱글룸", en: "Single room", rom: "sing-geul-rum" },
        { ko: "더블룸", en: "Double room", rom: "deo-beul-rum" },
        { ko: "짐 좀 맡아 주세요", en: "Please hold my luggage", rom: "jim-jom-mat-a-ju-se-yo" },
        { ko: "엘리베이터", en: "Elevator", rom: "el-li-be-i-teo" },
        { ko: "호텔 로비", en: "Hotel lobby", rom: "ho-tel-lo-bi" },
        { ko: "서비스", en: "Service", rom: "seo-bi-seu" },
        { ko: "방 바꿔주세요", en: "Please change my room", rom: "bang-ba-kkwo-ju-se-yo" },
        { ko: "방 카드키를 잃어버렸어요", en: "I lost my room card key", rom: "bang-ka-deu-ki-reul-i-reo-beo-ryeo-sseo-yo" }
    ],
    help: [
        { ko: "도와주세요", en: "Please help me", rom: "do-wa-ju-se-yo" },
        { ko: "경찰", en: "Police", rom: "gyeong-chal" },
        { ko: "병원", en: "Hospital", rom: "byeong-won" },
        { ko: "길을 잃었어요", en: "I'm lost", rom: "gi-reul-i-reo-sseo-yo" },
        { ko: "괜찮아요", en: "It's okay", rom: "gwaen-chan-a-yo" },
        { ko: "잘 못 들었어요", en: "I didn't hear well", rom: "jal-mot-deu-reo-sseo-yo" },
        { ko: "한국어를 잘 못해요", en: "I am not good at Korean", rom: "han-gu-geo-reul-jal-mot-hae-yo" },
        { ko: "영어 할 수 있어요?", en: "Can you speak English?", rom: "yeong-eo-hal-su-i-sseo-yo" },
        { ko: "천천히 말해주세요", en: "Please speak slowly", rom: "cheon-cheon-hi-mal-hae-ju-se-yo" },
        { ko: "이해 못 했어요", en: "I don't understand", rom: "i-hae-mot-hae-sseo-yo" },
        { ko: "지갑을 잃어버렸어요", en: "I lost my wallet", rom: "ji-ga-beul-i-reo-beo-ryeo-sseo-yo" },
        { ko: "여권을 잃어버렸어요", en: "I lost my passport", rom: "yeo-gwon-eul-i-reo-beo-ryeo-sseo-yo" },
        { ko: "경찰서가 어디예요?", en: "Where is the police station?", rom: "gyeong-chal-seo-ga-eo-di-ye-yo" },
        { ko: "의사 선생님 좀 불러주세요", en: "Please call a doctor", rom: "ui-sa-seon-saeng-nim-jom-bul-leo-ju-se-yo" },
        { ko: "길을 잃었어요", en: "I'm lost", rom: "gi-reul-i-reo-sseo-yo" },
        { ko: "여기 아파요", en: "It hurts here", rom: "yeo-gi-a-pa-yo" },
        { ko: "이거 어떻게 해요?", en: "How do I do this?", rom: "i-geo-eo-tteo-ke-hae-yo" },
        { ko: "도와주실 수 있나요?", en: "Can you help me?", rom: "do-wa-ju-sil-su-i-nna-yo" },
        { ko: "급한 일이 있어요", en: "I have an urgent matter", rom: "geup-han-il-i-i-sseo-yo" },
        { ko: "괜찮습니다", en: "It's okay (formal)", rom: "gwaen-chan-seum-ni-da" },
        { ko: "비상 상황", en: "Emergency situation", rom: "bi-sang-sang-hwang" },
        { ko: "위험해요", en: "It's dangerous", rom: "wi-heom-hae-yo" },
        { ko: "누가 저를 쫓아와요", en: "Someone is following me", rom: "nu-ga-jeo-reul-jjo-cha-wa-yo" },
        { ko: "소매치기 당했어요", en: "I was pickpocketed", rom: "so-mae-chi-gi-dang-hae-sseo-yo" },
        { ko: "핸드폰을 잃어버렸어요", en: "I lost my phone", rom: "haen-deu-pon-eul-i-reo-beo-ryeo-sseo-yo" },
        { ko: "사고가 났어요", en: "There was an accident", rom: "sa-go-ga-na-sseo-yo" },
        { ko: "구급차 불러주세요", en: "Please call an ambulance", rom: "gu-geup-cha-bul-leo-ju-se-yo" },
        { ko: "통역", en: "Interpretation", rom: "tong-yeok" },
        { ko: "여기에 있어요", en: "I am here", rom: "yeo-gi-e-i-sseo-yo" },
        { ko: "도와주셔서 감사합니다", en: "Thank you for your help", rom: "do-wa-ju-syeo-seo-gam-sa-ham-ni-da" }
    ]
};

let phrases = [];
let shuffledPhrases = [];
let currentPhrase = {};
let buffer = [];

const consonants = { "ㄱ":"g", "ㄲ":"kk", "ㄴ":"n", "ㄷ":"d", "ㄸ":"tt", "ㄹ":"r/l", "ㅁ":"m", "ㅂ":"b", "ㅃ":"pp", "ㅅ":"s", "ㅆ":"ss", "ㅇ":"ng", "ㅈ":"j", "ㅉ":"jj", "ㅊ":"ch", "ㅋ":"k", "ㅌ":"t", "ㅍ":"p", "ㅎ":"h" };
const vowels = { "ㅏ":"a", "ㅐ":"ae", "ㅑ":"ya", "ㅒ":"yae", "ㅓ":"eo", "ㅔ":"e", "ㅕ":"yeo", "ㅖ":"ye", "ㅗ":"o", "ㅛ":"yo", "ㅜ":"u", "ㅠ":"yu", "ㅡ":"eu", "ㅣ":"i" };

let isSynthReady = false;
let synth = window.speechSynthesis;
let voices = [];
let koreanVoice = null;
let lastUserInteraction = 0;

let recognition = null;
let isRecognizing = false;

// ===== Initialization & Setup =====
function initSpeechSynthesis() {
    if (!synth) {
        console.error("Speech Synthesis API not supported on this browser.");
        return;
    }
    synth.onvoiceschanged = () => {
        voices = synth.getVoices();
        koreanVoice = getKoreanVoice();
        isSynthReady = !!koreanVoice;
        if (!isSynthReady) {
            console.warn("Korean voice not found. Speech functionality may not work.");
        } else {
            console.log("Speech synthesis engine ready.");
        }
    };
    voices = synth.getVoices();
    if (voices.length > 0) {
        synth.onvoiceschanged();
    }
}

function getKoreanVoice() {
    const preferredVoices = ["Google 한국의", "Samsung Korean"];
    for (const name of preferredVoices) {
        const voice = voices.find(v => v.name.includes(name) && v.lang.startsWith("ko"));
        if (voice) return voice;
    }
    const fallbackVoice = voices.find(v => v.lang.startsWith("ko"));
    return fallbackVoice || null;
}

function safeSpeak(text) {
    if (!isSynthReady) {
        console.warn("Speech synthesis engine not ready. Skipping playback.");
        return;
    }
    const now = new Date().getTime();
    if (now - lastUserInteraction > 5000) {
        console.warn("User interaction timed out. Audio might be blocked.");
        return;
    }
    try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "ko-KR";
        if (koreanVoice) u.voice = koreanVoice;
        u.rate = 0.6;
        u.pitch = 1.0;
        u.onend = () => console.log("Speech finished:", text);
        u.onerror = (e) => console.error(`Speech synthesis error:`, e);
        synth.speak(u);
    } catch(e) {
        console.error("Unexpected speech synthesis failure:", e);
    }
}

function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        console.warn("Speech Recognition API not supported. Voice input disabled.");
        document.querySelector('button[onclick="startRecognition()"]').style.display = 'none';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;

    recognition.onstart = () => {
        isRecognizing = true;
        document.getElementById('message').innerText = "🎤 Speaking...";
        document.getElementById('message').style.color = 'blue';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        console.log('Recognized:', transcript);
        document.getElementById('input').value = transcript;
        checkAnswer(transcript);
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        document.getElementById('message').innerText = `❌ Recognition failed: ${event.error}`;
        document.getElementById('message').style.color = 'red';
        isRecognizing = false;
    };

    recognition.onend = () => {
        isRecognizing = false;
        if (document.getElementById('message').innerText.includes("Speaking")) {
            document.getElementById('message').innerText = "Recognition ended. Try again.";
        }
    };
}

function startRecognition() {
    lastUserInteraction = new Date().getTime();
    if (isRecognizing) {
        recognition.stop();
        return;
    }
    if (recognition) {
        recognition.start();
    }
}

// ===== Game Logic =====
function startGame(category) {
    phrases = [...phraseCategories[category]];
    shufflePhrases();
    document.getElementById("word").innerText = "Game started!";
    setTimeout(nextWord, 500);
}

function shufflePhrases() {
    shuffledPhrases = [...phrases].sort(() => Math.random() - 0.5);
    updateCounter();
}

function updateCounter(){
    document.getElementById("counter").textContent = `Phrases remaining: ${shuffledPhrases.length}`;
}

function nextWord() {
    lastUserInteraction = new Date().getTime();
    if (!shuffledPhrases.length) {
        document.getElementById("word").innerText = "Category complete! Shuffling...";
        shufflePhrases();
        if (!shuffledPhrases.length) {
            document.getElementById("word").innerText = "No phrases available in this category.";
            document.getElementById("translation").innerText = "";
            document.getElementById("romanization").innerText = "";
            return;
        }
    }

    currentPhrase = shuffledPhrases.pop();
    document.getElementById("word").innerText = currentPhrase.ko;
    document.getElementById("translation").innerText = `(${currentPhrase.en})`;
    document.getElementById("romanization").innerText = currentPhrase.rom || "";
    document.getElementById("input").value = "";
    document.getElementById("message").innerText = "";
    document.getElementById("message").style.color = "";
    buffer = [];
    updateCounter();
    setTimeout(() => safeSpeak(currentPhrase.ko), 120);
}

function checkAnswer(userAnswer) {
    lastUserInteraction = new Date().getTime();
    if (!userAnswer) {
        userAnswer = document.getElementById("input").value.trim();
    }

    const messageEl = document.getElementById("message");
    if (!currentPhrase.ko || !userAnswer) return;

    const cleanString = (str) => {
        return str.replace(/[^\uAC00-\uD7AF\u3131-\u318E\s]/g, '');
    };

    const cleanedUserAnswer = cleanString(userAnswer);
    const cleanedCorrectAnswer = cleanString(currentPhrase.ko);

    if (cleanedUserAnswer === cleanedCorrectAnswer) {
        messageEl.innerText = "✅ Correct!";
        messageEl.style.color = "green";
        safeSpeak(currentPhrase.ko);
        setTimeout(nextWord, 1400);
    } else {
        messageEl.innerText = `❌ Wrong! The correct answer is: ${currentPhrase.ko}`;
        messageEl.style.color = "red";
        safeSpeak("Try again.");
    }
}

function press(key) {
    lastUserInteraction = new Date().getTime();
    buffer.push(key);
    updateInput();
}

function backspace(){
    lastUserInteraction = new Date().getTime();
    buffer.pop();
    updateInput();
}
function space(){
    lastUserInteraction = new Date().getTime();
    buffer.push(" ");
    updateInput();
}
function enter(){
    lastUserInteraction = new Date().getTime();
    checkAnswer();
}
function updateInput(){
    document.getElementById("input").value = Hangul.assemble(buffer);
}
function speakWord(){
    lastUserInteraction = new Date().getTime();
    if (currentPhrase.ko) safeSpeak(currentPhrase.ko);
}

// ===== Keyboard Rendering =====
function renderKeyboard(){
    const cDiv = document.getElementById("consonants");
    const vDiv = document.getElementById("vowels");

    for (const [ko, rom] of Object.entries(consonants)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        cDiv.appendChild(btn);
    }
    for (const [ko, rom] of Object.entries(vowels)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        vDiv.appendChild(btn);
    }
}

// ===== Initialization =====
window.addEventListener("load", () => {
    initSpeechSynthesis();
    initSpeechRecognition();
    renderKeyboard();
    updateCounter();
});