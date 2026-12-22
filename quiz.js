/**
 * quiz.js
 * Interactive Kid-Friendly World Geography Quiz Mini-Game
 * - Full Voice Read-Aloud Support (廣東話 / 普通話 / English) for:
 *   Question text, Hint box, EVERY individual option (A/B/C/D without selecting it!), and Answer Explanation!
 * - Rich question bank covering World Records, HK Travel Times, Seven Continents,
 *   Famous Landmarks, Animals, and Scenic Towns around the world!
 */
window.QUIZ_BANK = [
  {
    id: "q-largest-country",
    priority: true,
    category: "🏆 世界之最",
    question: "世界上面積最大的國家是哪一個？",
    options: [
      { label: "俄羅斯", sub: "Russia", emoji: "🇷🇺" },
      { label: "中國", sub: "China", emoji: "🇨🇳" },
      { label: "美國", sub: "United States", emoji: "🇺🇸" },
      { label: "澳洲", sub: "Australia", emoji: "🇦🇺" }
    ],
    answerIndex: 0,
    hint: "這個國家橫跨歐洲和亞洲，足足有超過 15,000 個香港那麼大，而且以「俄羅斯套娃」聞名！",
    explain: "答對了！俄羅斯面積超過 1,709 萬平方公里，是世界上面積最大的國家，橫跨 11 個時區！",
    placeId: "russia"
  },
  {
    id: "q-smallest-country",
    priority: true,
    category: "🔎 世界之最",
    question: "世界上面積最小、走路 1 小時就能繞完一圈的國家是哪一個？",
    options: [
      { label: "新加坡", sub: "Singapore", emoji: "🇸🇬" },
      { label: "梵蒂岡", sub: "Vatican City", emoji: "🇻🇦" },
      { label: "瑞士", sub: "Switzerland", emoji: "🇨🇭" },
      { label: "英國", sub: "United Kingdom", emoji: "🇬🇧" }
    ],
    answerIndex: 1,
    hint: "它藏在意大利首都羅馬裏面，比香港海洋公園還要小喔！",
    explain: "沒錯！梵蒂岡面積只有 0.44 平方公里，是世界上最小的國家，人口只有約 800 人！",
    placeId: "vatican"
  },
  {
    id: "q-hk-tokyo-flight",
    priority: true,
    category: "✈️ 香港出發",
    question: "從香港坐飛機直飛日本東京，大約需要多長時間？",
    options: [
      { label: "約 1 小時", sub: "好似搭巴士咁快", emoji: "⚡" },
      { label: "約 4 小時", sub: "睇兩套卡通片就到", emoji: "✈️" },
      { label: "約 16 小時", sub: "要飛大半日", emoji: "🌙" },
      { label: "約 3 天", sub: "要飛幾日幾夜", emoji: "🗓️" }
    ],
    answerIndex: 1,
    hint: "日本在香港東北方約 2,890 公里，比飛英國倫敦（13.5小時）近好多！",
    explain: "太聰明了！香港直飛東京大約 4 小時 15 分鐘，坐郵輪則需要約 4 天！",
    placeId: "tokyo"
  },
  {
    id: "q-australia-animals",
    priority: true,
    category: "🦘 認識大洋洲",
    question: "澳洲最出名的兩種可愛原生動物，而且袋鼠數量比人口還要多，它們是？",
    options: [
      { label: "袋鼠和樹熊", sub: "Kangaroo & Koala", emoji: "🇦🇺" },
      { label: "大熊貓和金絲猴", sub: "Giant Panda", emoji: "🇨🇳" },
      { label: "皇帝企鵝和海豹", sub: "Emperor Penguin", emoji: "🇦🇶" },
      { label: "長頸鹿和獅子", sub: "Giraffe & Lion", emoji: "🇰🇪" }
    ],
    answerIndex: 0,
    hint: "一種會把寶寶裝在肚前育兒袋裏跳來跳去，另一種最愛抱著尤加利樹睡覺！",
    explain: "答對了！澳洲最出名的是袋鼠、樹熊（無尾熊）、悉尼歌劇院和大堡礁！",
    placeId: "australia"
  },
  {
    id: "q-giethoorn",
    category: "🏡 童話鄉鎮",
    question: "荷蘭有一座沒有馬路給汽車行駛、居民出入全部坐小船穿過 170 多座木橋的小鎮，叫什麼名字？",
    options: [
      { label: "羊角村", sub: "Giethoorn", emoji: "🇳🇱" },
      { label: "白川鄉", sub: "Shirakawa-go", emoji: "🇯🇵" },
      { label: "舍夫沙萬", sub: "Chefchaouen", emoji: "🇲🇦" },
      { label: "霍比屯小鎮", sub: "Hobbiton", emoji: "🇳🇿" }
    ],
    answerIndex: 0,
    hint: "它被稱為「荷蘭綠色威尼斯」，名字跟一種可愛的農場動物的角有關！",
    explain: "好叻呀！荷蘭羊角村沒有汽車馬路，出門全靠在清澈運河開小電動船！",
    placeId: "giethoorn"
  },
  {
    id: "q-machu-picchu",
    category: "🦙 天空之城",
    question: "建在秘魯安第斯高山雲霧中、被譽為「天空之城」而且有很多可愛羊駝（草泥馬）的古城是？",
    options: [
      { label: "馬丘比丘", sub: "Machu Picchu", emoji: "🇵🇪" },
      { label: "聖托里尼", sub: "Santorini", emoji: "🇬🇷" },
      { label: "九份山城", sub: "Jiufen", emoji: "🇹🇼" },
      { label: "哈爾施塔特", sub: "Hallstatt", emoji: "🇦🇹" }
    ],
    answerIndex: 0,
    hint: "它位於南美洲的秘魯，是古代印加帝國用巨石堆砌出來的神秘山城！",
    explain: "答對了！馬丘比丘是世界新七大奇蹟之一，經常有毛茸茸的羊駝在草地吃草！",
    placeId: "machu-picchu"
  },
  {
    id: "q-neuschwanstein",
    category: "🏰 夢幻城堡",
    question: "迪士尼樂園「睡美人城堡」的設計靈感，來自德國阿爾卑斯山上的哪一座白色童話城堡？",
    options: [
      { label: "新天鵝堡", sub: "Neuschwanstein", emoji: "🇩🇪" },
      { label: "故宮紫禁城", sub: "Forbidden City", emoji: "🇨🇳" },
      { label: "泰姬陵", sub: "Taj Mahal", emoji: "🇮🇳" },
      { label: "羅馬鬥獸場", sub: "Colosseum", emoji: "🇮🇹" }
    ],
    answerIndex: 0,
    hint: "這座城堡的名字裏有一種雪白優雅的湖泊大鳥，就建在德國富森小鎮的山上！",
    explain: "太聰明了！德國富森山上的新天鵝堡就是迪士尼童話城堡的原型！",
    placeId: "fussen"
  },
  {
    id: "q-santorini",
    category: "💙 著名景點",
    question: "以「白色小屋配藍色圓頂」和世界最美日落聞名的愛琴海火山小島「聖托里尼」位於哪個國家？",
    options: [
      { label: "希臘", sub: "Greece", emoji: "🇬🇷" },
      { label: "冰島", sub: "Iceland", emoji: "🇮🇸" },
      { label: "墨西哥", sub: "Mexico", emoji: "🇲🇽" },
      { label: "馬來西亞", sub: "Malaysia", emoji: "🇲🇾" }
    ],
    answerIndex: 0,
    hint: "這個歐洲國家同時也是古代奧林匹克運動會的發源地，首都叫雅典！",
    explain: "滿分！聖托里尼就在希臘的愛琴海裏，藍白圓頂和火山懸崖像明信片一樣美！",
    placeId: "santorini"
  },
  {
    id: "q-iceland",
    category: "🌋 神奇自然",
    question: "哪個歐洲島國既有巨大冰川又有活火山和噴出熱水柱的「間歇泉」，被稱為「冰與火之國」，而且全島沒有蚊子？",
    options: [
      { label: "冰島", sub: "Iceland", emoji: "🇮🇸" },
      { label: "西班牙", sub: "Spain", emoji: "🇪🇸" },
      { label: "泰國", sub: "Thailand", emoji: "🇹🇭" },
      { label: "肯亞", sub: "Kenya", emoji: "🇰🇪" }
    ],
    answerIndex: 0,
    hint: "它的名字裏面就有一個「冰」字，首都雷克雅未克是全世界最北的首都！",
    explain: "答對了！冰島有冰川、火山、藍湖溫泉和北極光，真是神奇的冰與火之國！",
    placeId: "iceland"
  },
  {
    id: "q-xian-terracotta",
    category: "🗿 世界奇蹟",
    question: "擁有超過八千個真人大小古代陶俑武士的「兵馬俑」，位於中國哪一座歷史古都？",
    options: [
      { label: "西安", sub: "Xi'an", emoji: "🇨🇳" },
      { label: "上海", sub: "Shanghai", emoji: "🇨🇳" },
      { label: "香港", sub: "Hong Kong", emoji: "🇭🇰" },
      { label: "台北", sub: "Taipei", emoji: "🇹🇼" }
    ],
    answerIndex: 0,
    hint: "這座城市是古代絲綢之路的起點，還有一座可以騎單車的大城牆！",
    explain: "好棒！秦始皇兵馬俑就在中國西安，每個陶俑的面貌和髮型都各不相同！",
    placeId: "xian"
  },
  {
    id: "q-shirakawa-go",
    category: "🏡 特色鄉鎮",
    question: "以「合掌造」斜斜的雪屋聞名、被列為世界遺產的「白川鄉」在哪個國家？",
    options: [
      { label: "瑞士", sub: "Switzerland", emoji: "🇨🇭" },
      { label: "加拿大", sub: "Canada", emoji: "🇨🇦" },
      { label: "日本", sub: "Japan", emoji: "🇯🇵" },
      { label: "韓國", sub: "South Korea", emoji: "🇰🇷" }
    ],
    answerIndex: 2,
    hint: "這個國家還有富士山、櫻花和新幹線子彈火車！",
    explain: "答對了！白川鄉位於日本岐阜縣山區，像雙手合十的屋頂能讓厚雪滑落！",
    placeId: "shirakawa-go"
  },
  {
    id: "q-drive-australia",
    category: "🚗 交通小博士",
    question: "從香港出發去「澳洲」，可以只靠汽車直接駕車過去嗎？",
    options: [
      { label: "可以，開 5 小時就到", sub: "高速公路直達", emoji: "🛣️" },
      { label: "不可以，中間隔著大海", sub: "需要坐飛機或郵輪", emoji: "🌊" },
      { label: "可以，有跨海大橋", sub: "由香港連去澳洲", emoji: "🌉" },
      { label: "可以，只需 1 天", sub: "一日來回", emoji: "🚗" }
    ],
    answerIndex: 1,
    hint: "轉一轉 3D 地球儀看看澳洲四周被什麼包圍著吧！",
    explain: "好棒！澳洲被印度洋和太平洋包圍，沒有陸地連接香港，所以要去澳洲通常坐飛機（約 9 小時）或郵輪（約 12 天）！",
    placeId: "australia"
  },
  {
    id: "q-taio",
    category: "🏠 認識香港",
    question: "香港有一個建在水面上的棚屋漁村，被稱為「東方威尼斯」，還有機會見到中華白海豚，它是哪裏？",
    options: [
      { label: "大澳", sub: "Tai O", emoji: "🛶" },
      { label: "烏鎮", sub: "Wuzhen", emoji: "🏮" },
      { label: "五漁村", sub: "Cinque Terre", emoji: "🎨" },
      { label: "皇后鎮", sub: "Queenstown", emoji: "🐑" }
    ],
    answerIndex: 0,
    hint: "它位於香港的大嶼山，香噴噴的蝦醬好出名！",
    explain: "答中了！大澳就在香港大嶼山，從市區搭車或渡輪約 1 小時多就能探訪水上棚屋！",
    placeId: "tai-o"
  },
  {
    id: "q-pyramids",
    category: "🏛️ 世界奇蹟",
    question: "超過四千五百年歷史的「大金字塔」和「獅身人面像」位於哪個非洲國家？",
    options: [
      { label: "肯亞", sub: "Kenya", emoji: "🇰🇪" },
      { label: "埃及", sub: "Egypt", emoji: "🇪🇬" },
      { label: "印度", sub: "India", emoji: "🇮🇳" },
      { label: "巴西", sub: "Brazil", emoji: "🇧🇷" }
    ],
    answerIndex: 1,
    hint: "非洲最長的河流「尼羅河」流過這個沙漠國家，首都叫開羅！",
    explain: "厲害！金字塔就在埃及開羅旁邊的吉薩高原，是古代世界七大奇蹟中唯一留存至今的奇蹟！",
    placeId: "egypt"
  },
  {
    id: "q-santa-village",
    category: "🎅 童話鄉鎮",
    question: "位於北極圈上、可以寄信給聖誕老人和看北極光的「聖誕老人村」在哪個國家？",
    options: [
      { label: "芬蘭（羅瓦涅米）", sub: "Finland", emoji: "🇫🇮" },
      { label: "法國（科爾馬）", sub: "France", emoji: "🇫🇷" },
      { label: "意大利（五漁村）", sub: "Italy", emoji: "🇮🇹" },
      { label: "泰國（曼谷）", sub: "Thailand", emoji: "🇹🇭" }
    ],
    answerIndex: 0,
    hint: "這個北歐國家冬天冰天雪地，有很多可愛的馴鹿幫聖誕老人拉雪橇！",
    explain: "答對了！芬蘭羅瓦涅米就在北極圈上，每年都收到來自世界各地小朋友的許願信！",
    placeId: "rovaniemi"
  },
  {
    id: "q-antarctica-penguin",
    category: "🐧 七大洲探索",
    question: "地球七大洲中最寒冷、住著成群可愛「皇帝企鵝」、不屬於任何一個國家的大陸是哪一個？",
    options: [
      { label: "北美洲", sub: "North America", emoji: "🇺🇸" },
      { label: "歐洲", sub: "Europe", emoji: "🇫🇷" },
      { label: "南極洲", sub: "Antarctica", emoji: "🇦🇶" },
      { label: "非洲", sub: "Africa", emoji: "🇪🇬" }
    ],
    answerIndex: 2,
    hint: "它在地球最南端，一片白茫茫的冰雪與大冰山，只有各國科學家駐紮做研究！",
    explain: "太棒了！南極洲是七大洲最冷的冰雪王國，住著皇帝企鵝，而且是全人類共同保護的和平科研大陸！",
    placeId: "antarctica"
  },
  {
    id: "q-switzerland-ship",
    category: "🚢 地理小考驗",
    question: "從香港出發去「瑞士」，為什麼不能直接坐郵輪開到瑞士的海港？",
    options: [
      { label: "因為瑞士太熱", sub: "海水蒸發了", emoji: "☀️" },
      { label: "因為瑞士是內陸國家，沒有靠海", sub: "四周都是高山和鄰國", emoji: "🏔️" },
      { label: "因為郵輪不喜歡朱古力", sub: "船長怕肥", emoji: "🍫" },
      { label: "因為瑞士沒有地圖", sub: "找不到路", emoji: "🗺️" }
    ],
    answerIndex: 1,
    hint: "瑞士位於歐洲阿爾卑斯山脈中間，看看 3D 地圖上它有沒有海岸線？",
    explain: "滿分！瑞士是群山環抱的內陸國，沒有海岸線，所以從香港去瑞士坐飛機（約 13 小時）最方便！",
    placeId: "switzerland"
  },
  {
    id: "q-italy-boot",
    category: "🍕 趣味地圖",
    question: "在地圖上形狀長得像一隻「高跟長靴」，同時是薄餅 (Pizza) 和意式雪糕故鄉的是哪個國家？",
    options: [
      { label: "法國", sub: "France", emoji: "🇫🇷" },
      { label: "意大利", sub: "Italy", emoji: "🇮🇹" },
      { label: "韓國", sub: "South Korea", emoji: "🇰🇷" },
      { label: "新加坡", sub: "Singapore", emoji: "🇸🇬" }
    ],
    answerIndex: 1,
    hint: "它的首都叫做羅馬，還有會傾斜的比薩斜塔喔！",
    explain: "答對啦！意大利在歐洲南部的地中海裏，形狀就像一隻正在踢足球的長靴！",
    placeId: "italy"
  },
  {
    id: "q-audio-paris",
    category: "🔊 聽力大挑戰",
    question: "按下面喇叭聽聽英文讀音，這座擁有「艾菲爾鐵塔」的城市是哪一個？",
    speakText: "Paris, France",
    speakLang: "en",
    options: [
      { label: "倫敦", sub: "London", emoji: "🇬🇧" },
      { label: "巴黎", sub: "Paris", emoji: "🇫🇷" },
      { label: "紐約", sub: "New York", emoji: "🇺🇸" },
      { label: "羅馬", sub: "Rome", emoji: "🇮🇹" }
    ],
    answerIndex: 1,
    hint: "這個城市是法國的首都，還收藏了名畫《蒙羅麗莎》！",
    explain: "耳朵真靈敏！Paris 就是法國首都「巴黎」，廣東話讀 baa1 lai4，普通話讀 Bālí！",
    placeId: "paris"
  },
  {
    id: "q-brazil-amazon",
    category: "🦜 自然奇觀",
    question: "哪個南美洲國家擁有「地球之肺」亞馬遜熱帶雨林，也是贏得最多世界盃的「足球王國」？",
    options: [
      { label: "巴西", sub: "Brazil", emoji: "🇧🇷" },
      { label: "加拿大", sub: "Canada", emoji: "🇨🇦" },
      { label: "泰國", sub: "Thailand", emoji: "🇹🇭" },
      { label: "埃及", sub: "Egypt", emoji: "🇪🇬" }
    ],
    answerIndex: 0,
    hint: "從香港坐飛機去這裏要跨過半個地球，足足要 26 小時左右！",
    explain: "太棒了！巴西是南美洲最大的國家，亞馬遜雨林裏住著金剛鸚鵡、大嘴鳥和樹懶！",
    placeId: "brazil"
  }
];

(function () {
  class QuizGame {
    constructor(options) {
      this.audio = options.audio;
      this.globe = options.globe;
      this.placesById = options.placesById;
      this.onClose = options.onClose || (() => {});

      this.questions = [];
      this.currentIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.hintUsedCount = 0;
      this.answered = false;
      this.totalPerRound = 8;

      // Kid-friendly voice reading settings inside Quiz!
      this.voiceLang = "zh-HK"; // zh-HK | zh-CN | en
      this.autoRead = false;

      this.bindDOM();
    }

    bindDOM() {
      this.modal = document.getElementById("quiz-modal");
      this.bodyEl = document.getElementById("quiz-body");
      this.progressFill = document.getElementById("quiz-progress-fill");
      this.progressText = document.getElementById("quiz-progress-text");
      this.scoreEl = document.getElementById("quiz-score-val");
      this.streakEl = document.getElementById("quiz-streak-val");
      this.confettiLayer = document.getElementById("confetti-layer");

      document.getElementById("quiz-close-btn").addEventListener("click", () => this.close());
    }

    speakWithHighlight(text, btnEl, overrideLang = null) {
      const lang = overrideLang || this.voiceLang;
      this.bodyEl.querySelectorAll(".q-speak-btn.speaking").forEach((el) => el.classList.remove("speaking"));
      this.audio.speak(text, lang, {
        onStart: () => {
          if (btnEl) btnEl.classList.add("speaking");
        },
        onEnd: () => {
          if (btnEl) btnEl.classList.remove("speaking");
        }
      });
    }

    start() {
      this.audio.stop();
      this.audio.playSfx("pop");

      const priorityQs = window.QUIZ_BANK.filter((q) => q.priority);
      const otherQs = window.QUIZ_BANK.filter((q) => !q.priority).sort(() => Math.random() - 0.5);
      this.questions = [...priorityQs, ...otherQs].slice(0, this.totalPerRound);

      this.currentIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.hintUsedCount = 0;
      this.answered = false;

      this.modal.classList.remove("hidden");
      this.renderQuestion();
    }

    close() {
      this.audio.stop();
      this.globe.setHintRegion(null);
      this.modal.classList.add("hidden");
      this.onClose();
    }

    renderQuestion() {
      this.answered = false;
      this.audio.stop();
      this.globe.setHintRegion(null);
      const q = this.questions[this.currentIndex];

      this.scoreEl.textContent = this.score;
      this.streakEl.textContent = this.streak;
      this.progressText.textContent = `第 ${this.currentIndex + 1} / ${this.questions.length} 題`;
      this.progressFill.style.width = `${(this.currentIndex / this.questions.length) * 100}%`;

      const audioBtnHtml = q.speakText
        ? `<button type="button" class="quiz-audio-btn" id="quiz-speak-btn">🎧 按這裏聽英文題目讀音</button>`
        : "";

      const letters = ["A", "B", "C", "D"];
      const optionsHtml = q.options
        .map(
          (opt, idx) => `
          <div class="quiz-opt-wrap">
            <button type="button" class="quiz-opt-btn" data-idx="${idx}">
              <span class="quiz-opt-letter">${letters[idx]}</span>
              <span class="quiz-opt-emoji">${window.FlagKit ? window.FlagKit.renderFlagHtml(opt.emoji, "md") : opt.emoji}</span>
              <span class="quiz-opt-text">
                <strong>${opt.label}</strong>
                <small>${opt.sub}</small>
              </span>
            </button>
            <button type="button" class="q-speak-btn opt-speak-btn" data-opt-speak="${idx}" title="朗讀選項 ${letters[idx]}" aria-label="朗讀選項 ${opt.label}">🔊</button>
          </div>`
        )
        .join("");

      const hkFlag = window.FlagKit ? window.FlagKit.renderFlagHtml("🇭🇰", "sm") : "🇭🇰";
      const cnFlag = window.FlagKit ? window.FlagKit.renderFlagHtml("🇨🇳", "sm") : "🇨🇳";
      const gbFlag = window.FlagKit ? window.FlagKit.renderFlagHtml("🇬🇧", "sm") : "🇬🇧";

      this.bodyEl.innerHTML = `
        <!-- Kid-friendly Quiz Voice Toolbar -->
        <div class="quiz-voice-bar">
          <span class="qv-label">🔊 朗讀語音：</span>
          <div class="qv-lang-group">
            <button type="button" class="qv-lang-btn ${this.voiceLang === "zh-HK" ? "active" : ""}" data-qlang="zh-HK">${hkFlag} 廣東話</button>
            <button type="button" class="qv-lang-btn ${this.voiceLang === "zh-CN" ? "active" : ""}" data-qlang="zh-CN">${cnFlag} 普通話</button>
            <button type="button" class="qv-lang-btn ${this.voiceLang === "en" ? "active" : ""}" data-qlang="en">${gbFlag} English</button>
          </div>
          <button type="button" class="qv-auto-btn ${this.autoRead ? "active" : ""}" id="quiz-auto-read-btn" title="每換一題自動讀出題目">
            ${this.autoRead ? "🔁 自動讀題：開" : "🔇 自動讀題：關"}
          </button>
        </div>

        <div class="quiz-cat-row">
          <span class="quiz-cat-badge">${q.category}</span>
          <button type="button" class="quiz-hint-btn" id="quiz-hint-btn">💡 睇簡單提示</button>
        </div>

        <!-- Question Title + Dedicated Speak Button -->
        <div class="quiz-question-row">
          <h3 class="quiz-question-title">${q.question}</h3>
          <button type="button" class="q-speak-btn q-main-speak" id="quiz-read-question-btn" title="朗讀題目給小朋友聽" aria-label="朗讀題目">
            🔊 <span>讀題目</span>
          </button>
        </div>

        ${audioBtnHtml}

        <!-- Hint Box + Dedicated Speak Hint Button -->
        <div class="quiz-hint-box hidden" id="quiz-hint-box">
          <span class="quiz-hint-text">💡 <strong>小提示：</strong>${q.hint}</span>
          <button type="button" class="q-speak-btn q-mini-speak" id="quiz-read-hint-btn" title="朗讀提示" aria-label="朗讀提示">🔊</button>
        </div>

        <!-- Options Grid (each option has its own independent 🔊 speaker button!) -->
        <div class="quiz-options-grid">
          ${optionsHtml}
        </div>
        <div class="quiz-voice-tip">💡 唔識讀啲字？按問題或每個答案右邊嘅 <strong>🔊 喇叭仔</strong> 就可以聽讀音！</div>

        <div class="quiz-feedback hidden" id="quiz-feedback"></div>
        <div class="quiz-next-row hidden" id="quiz-next-row">
          <button type="button" class="quiz-next-btn" id="quiz-next-btn">
            ${this.currentIndex + 1 < this.questions.length ? "下一題 ➡️" : "睇成績頒獎 🏆"}
          </button>
        </div>
      `;

      // Voice language switcher
      this.bodyEl.querySelectorAll(".qv-lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.voiceLang = btn.dataset.qlang;
          this.audio.playSfx("pop");
          this.bodyEl.querySelectorAll(".qv-lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
        });
      });

      // Auto-read toggle
      const autoBtn = document.getElementById("quiz-auto-read-btn");
      autoBtn.addEventListener("click", () => {
        this.autoRead = !this.autoRead;
        autoBtn.classList.toggle("active", this.autoRead);
        autoBtn.textContent = this.autoRead ? "🔁 自動讀題：開" : "🔇 自動讀題：關";
        if (this.autoRead) {
          this.speakWithHighlight(q.question, document.getElementById("quiz-read-question-btn"));
        } else {
          this.audio.stop();
        }
      });

      // Read Question button
      const readQBtn = document.getElementById("quiz-read-question-btn");
      readQBtn.addEventListener("click", () => {
        // When English is selected, still read Cantonese/Chinese question clearly if no English question text,
        // or read with chosen voice cleanly
        const readLang = this.voiceLang === "en" ? "zh-HK" : this.voiceLang;
        this.speakWithHighlight(q.question, readQBtn, readLang);
      });

      // Read Hint button
      const readHintBtn = document.getElementById("quiz-read-hint-btn");
      readHintBtn.addEventListener("click", () => {
        const readLang = this.voiceLang === "en" ? "zh-HK" : this.voiceLang;
        this.speakWithHighlight(q.hint, readHintBtn, readLang);
      });

      // Independent Read Option buttons (DOES NOT submit answer!)
      this.bodyEl.querySelectorAll(".opt-speak-btn").forEach((sbtn) => {
        sbtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(sbtn.dataset.optSpeak);
          const opt = q.options[idx];
          if (!opt) return;
          if (this.voiceLang === "en") {
            this.speakWithHighlight(`${letters[idx]}, ${opt.sub || opt.label}`, sbtn, "en");
          } else {
            this.speakWithHighlight(`選項 ${letters[idx]}，${opt.label}`, sbtn, this.voiceLang);
          }
        });
      });

      // Listening challenge special button
      const speakBtn = document.getElementById("quiz-speak-btn");
      if (speakBtn) {
        speakBtn.addEventListener("click", () => {
          this.audio.speak(q.speakText, q.speakLang || "en");
        });
      }

      // Auto-read on question start if enabled
      if (this.autoRead) {
        setTimeout(() => {
          const readLang = this.voiceLang === "en" ? "zh-HK" : this.voiceLang;
          this.speakWithHighlight(q.question, readQBtn, readLang);
        }, 250);
      } else if (q.speakText) {
        setTimeout(() => this.audio.speak(q.speakText, q.speakLang || "en"), 250);
      }

      // Hint toggle button
      const hintBtn = document.getElementById("quiz-hint-btn");
      const hintBox = document.getElementById("quiz-hint-box");
      hintBtn.addEventListener("click", () => {
        if (hintBox.classList.contains("hidden")) {
          this.hintUsedCount++;
          this.audio.playSfx("hint");
          hintBox.classList.remove("hidden");
          hintBtn.textContent = "💡 已顯示提示";
          hintBtn.disabled = true;

          const target = this.placesById.get(q.placeId);
          if (target) {
            this.globe.flyTo(target.lat, target.lon, 3.6, 850);
            this.globe.setHintRegion({ lat: target.lat, lon: target.lon });
          }
        }
      });

      // Answer selection buttons
      this.bodyEl.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (this.answered) return;
          this.handleAnswer(Number(btn.dataset.idx));
        });
      });

      document.getElementById("quiz-next-btn").addEventListener("click", () => {
        this.audio.stop();
        this.currentIndex++;
        if (this.currentIndex < this.questions.length) {
          this.renderQuestion();
        } else {
          this.renderResult();
        }
      });
    }

    handleAnswer(selectedIdx) {
      this.answered = true;
      this.audio.stop();
      const q = this.questions[this.currentIndex];
      const isCorrect = selectedIdx === q.answerIndex;
      const btns = this.bodyEl.querySelectorAll(".quiz-opt-btn");

      btns.forEach((b, i) => {
        b.disabled = true;
        if (i === q.answerIndex) b.classList.add("correct");
        else if (i === selectedIdx && !isCorrect) b.classList.add("wrong");
      });

      const feedbackEl = document.getElementById("quiz-feedback");
      feedbackEl.classList.remove("hidden");

      const speakFeedbackText = isCorrect
        ? `好叻呀！答啱了！${q.explain}`
        : `差少少咋！正確答案係 ${q.options[q.answerIndex].label}。${q.explain}`;

      if (isCorrect) {
        this.score += 10;
        this.streak++;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;
        this.audio.playSfx("correct");
        this.launchConfetti(28);
        feedbackEl.className = "quiz-feedback is-correct";
        feedbackEl.innerHTML = `
          <span class="fb-icon">🎉</span>
          <div class="fb-body">
            <strong>好叻呀！答啱了 (+10 ⭐)</strong>
            <p>${q.explain}</p>
          </div>
          <button type="button" class="q-speak-btn q-mini-speak" id="quiz-read-fb-btn" title="朗讀講解" aria-label="朗讀講解">🔊</button>
        `;
      } else {
        this.streak = 0;
        this.audio.playSfx("wrong");
        feedbackEl.className = "quiz-feedback is-wrong";
        feedbackEl.innerHTML = `
          <span class="fb-icon">💡</span>
          <div class="fb-body">
            <strong>差少少咋！正確答案係「${q.options[q.answerIndex].label}」</strong>
            <p>${q.explain}</p>
          </div>
          <button type="button" class="q-speak-btn q-mini-speak" id="quiz-read-fb-btn" title="朗讀講解" aria-label="朗讀講解">🔊</button>
        `;
      }

      const fbSpeakBtn = document.getElementById("quiz-read-fb-btn");
      if (fbSpeakBtn) {
        fbSpeakBtn.addEventListener("click", () => {
          const readLang = this.voiceLang === "en" ? "zh-HK" : this.voiceLang;
          this.speakWithHighlight(speakFeedbackText, fbSpeakBtn, readLang);
        });
      }

      this.scoreEl.textContent = this.score;
      this.streakEl.textContent = this.streak;
      this.progressFill.style.width = `${((this.currentIndex + 1) / this.questions.length) * 100}%`;

      const target = this.placesById.get(q.placeId);
      if (target) {
        this.globe.setHintRegion(null);
        this.globe.setSelected(target.id);
        this.globe.flyTo(target.lat, target.lon, 2.55, 900);
      }

      document.getElementById("quiz-next-row").classList.remove("hidden");
    }

    renderResult() {
      this.audio.playSfx("win");
      this.launchConfetti(60);
      this.progressFill.style.width = "100%";
      this.progressText.textContent = "挑戰完成！";

      const maxScore = this.questions.length * 10;
      const ratio = this.score / maxScore;
      let rankTitle = "✈️ 快樂小旅客";
      let rankEmoji = "🌟";
      let rankMsg = "你已經認識咗好多世界地方！返去轉多幾次 3D 地球儀再嚟挑戰吧！";
      if (ratio >= 0.85) {
        rankTitle = "🏆 小小地球博士";
        rankEmoji = "👑";
        rankMsg = "嘩！你係超級世界地理小天才，全世界國家、城市同鄉鎮都難唔到你！";
      } else if (ratio >= 0.6) {
        rankTitle = "🧭 環球大探險家";
        rankEmoji = "🏅";
        rankMsg = "表現好出色！你對世界各地同交通時間好熟悉喔！";
      }

      this.bodyEl.innerHTML = `
        <div class="quiz-result-card">
          <div class="result-trophy">${rankEmoji}</div>
          <div class="result-rank">${rankTitle}</div>
          <div class="result-score-big">${this.score} <span>/ ${maxScore} ⭐</span></div>
          <p class="result-msg">${rankMsg}</p>
          <div class="result-stats">
            <div class="rstat"><strong>${this.score / 10} / ${this.questions.length}</strong><span>答對題數</span></div>
            <div class="rstat"><strong>🔥 ${this.bestStreak}</strong><span>最高連勝</span></div>
            <div class="rstat"><strong>💡 ${this.hintUsedCount}</strong><span>使用提示</span></div>
          </div>
          <div class="result-actions">
            <button type="button" class="quiz-next-btn" id="quiz-replay-btn">🔄 再玩一次</button>
            <button type="button" class="quiz-secondary-btn" id="quiz-back-globe-btn">🌍 繼續探索 3D 地球</button>
          </div>
        </div>
      `;

      document.getElementById("quiz-replay-btn").addEventListener("click", () => this.start());
      document.getElementById("quiz-back-globe-btn").addEventListener("click", () => this.close());
    }

    launchConfetti(count) {
      if (!this.confettiLayer) return;
      const colors = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff8fab", "#a66cff"];
      for (let i = 0; i < count; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = `${10 + Math.random() * 80}%`;
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = `${Math.random() * 0.35}s`;
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        this.confettiLayer.appendChild(piece);
        setTimeout(() => piece.remove(), 1900);
      }
    }
  }

  window.QuizGame = QuizGame;
})();
