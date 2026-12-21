/**
 * quiz.js
 * Interactive Kid-Friendly World Geography Quiz Mini-Game
 * - Multiple-choice questions + Simple Hints (簡單提示) + Optional 3D Globe visual clue
 * - Covers World Records (Largest/Smallest country), HK Travel Times, Cities & Towns,
 *   Landmarks, Animals, and Trilingual Audio Listening Questions!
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
    category: "🇭🇰 認識香港",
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
    id: "q-most-populated",
    category: "👨‍👩‍👧‍👦 世界之最",
    question: "以下哪個國家是目前全世界人口最多的國家（超過 14.3 億人），也是白色「泰姬陵」的所在地？",
    options: [
      { label: "巴西", sub: "Brazil", emoji: "🇧🇷" },
      { label: "英國", sub: "United Kingdom", emoji: "🇬🇧" },
      { label: "印度", sub: "India", emoji: "🇮🇳" },
      { label: "日本", sub: "Japan", emoji: "🇯🇵" }
    ],
    answerIndex: 2,
    hint: "這個南亞大國的古人發明了數字「0」和西洋棋！",
    explain: "好聰明！印度人口超過 14.3 億，與中國並列世界人口超級大國，泰姬陵更是世界奇蹟！",
    placeId: "india"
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
  },
  {
    id: "q-canada-flag",
    category: "🍁 認識世界",
    question: "世界上面積第二大、國旗中間有一片大紅楓葉的國家是哪一個？",
    options: [
      { label: "美國", sub: "United States", emoji: "🇺🇸" },
      { label: "加拿大", sub: "Canada", emoji: "🇨🇦" },
      { label: "俄羅斯", sub: "Russia", emoji: "🇷🇺" },
      { label: "英國", sub: "United Kingdom", emoji: "🇬🇧" }
    ],
    answerIndex: 1,
    hint: "這個北美洲國家盛產香甜的楓糖漿，有超美的班夫小鎮和尼亞加拉大瀑布！",
    explain: "答對了！加拿大面積接近 1,000 萬平方公里，僅次於俄羅斯，是世界第二大國家！",
    placeId: "canada"
  },
  {
    id: "q-kenya-animals",
    category: "🦒 動物王國",
    question: "如果想看獅子、長頸鹿、斑馬和震撼的「動物大遷徙」，應該飛去哪個非洲國家？",
    options: [
      { label: "肯亞", sub: "Kenya", emoji: "🇰🇪" },
      { label: "新加坡", sub: "Singapore", emoji: "🇸🇬" },
      { label: "瑞士", sub: "Switzerland", emoji: "🇨🇭" },
      { label: "日本", sub: "Japan", emoji: "🇯🇵" }
    ],
    answerIndex: 0,
    hint: "這個國家位於非洲東部，赤道正好穿過這裏，也是《獅子王》的靈感天地！",
    explain: "好叻呀！肯亞馬賽馬拉大草原每年都有數百萬隻野生動物大遷徙！",
    placeId: "kenya"
  },
  {
    id: "q-sydney-opera",
    category: "⛵ 世界地標",
    question: "擁有像白色貝殼和大帆船一樣的「歌劇院」，而且我們過冬天聖誕節時它正在過夏天的城市是？",
    options: [
      { label: "多倫多", sub: "Toronto", emoji: "🇨🇦" },
      { label: "莫斯科", sub: "Moscow", emoji: "🇷🇺" },
      { label: "悉尼", sub: "Sydney", emoji: "🇦🇺" },
      { label: "首爾", sub: "Seoul", emoji: "🇰🇷" }
    ],
    answerIndex: 2,
    hint: "它位於南半球的澳洲，從香港坐直航飛機約 9 小時就到！",
    explain: "滿分答案！悉尼位於南半球澳洲，季節和香港剛好相反，悉尼歌劇院是舉世聞名的海港地標！",
    placeId: "sydney"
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

    start() {
      this.audio.stop();
      this.audio.playSfx("pop");

      // Always include the priority questions (including "世上最大的國家是哪一個？")
      // then shuffle the remaining questions to make an 8-question adventure!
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
      this.globe.setHintRegion(null);
      const q = this.questions[this.currentIndex];

      this.scoreEl.textContent = this.score;
      this.streakEl.textContent = this.streak;
      this.progressText.textContent = `第 ${this.currentIndex + 1} / ${this.questions.length} 題`;
      this.progressFill.style.width = `${((this.currentIndex) / this.questions.length) * 100}%`;

      const audioBtnHtml = q.speakText
        ? `<button class="quiz-audio-btn" id="quiz-speak-btn">🔊 按這裏聽讀音 (${q.speakLang === "en" ? "English" : "讀音"})</button>`
        : "";

      const optionsHtml = q.options
        .map(
          (opt, idx) => `
          <button class="quiz-opt-btn" data-idx="${idx}">
            <span class="quiz-opt-letter">${["A", "B", "C", "D"][idx]}</span>
            <span class="quiz-opt-emoji">${window.FlagKit ? window.FlagKit.renderFlagHtml(opt.emoji, "md") : opt.emoji}</span>
            <span class="quiz-opt-text">
              <strong>${opt.label}</strong>
              <small>${opt.sub}</small>
            </span>
          </button>`
        )
        .join("");

      this.bodyEl.innerHTML = `
        <div class="quiz-cat-row">
          <span class="quiz-cat-badge">${q.category}</span>
          <button class="quiz-hint-btn" id="quiz-hint-btn">💡 睇簡單提示</button>
        </div>
        <h3 class="quiz-question-title">${q.question}</h3>
        ${audioBtnHtml}
        <div class="quiz-hint-box hidden" id="quiz-hint-box">
          <span>💡 <strong>小提示：</strong>${q.hint}</span>
        </div>
        <div class="quiz-options-grid">
          ${optionsHtml}
        </div>
        <div class="quiz-feedback hidden" id="quiz-feedback"></div>
        <div class="quiz-next-row hidden" id="quiz-next-row">
          <button class="quiz-next-btn" id="quiz-next-btn">
            ${this.currentIndex + 1 < this.questions.length ? "下一題 ➡️" : "睇成績頒獎 🏆"}
          </button>
        </div>
      `;

      // Bind audio listening button if present
      const speakBtn = document.getElementById("quiz-speak-btn");
      if (speakBtn) {
        speakBtn.addEventListener("click", () => {
          this.audio.speak(q.speakText, q.speakLang || "en");
        });
        setTimeout(() => this.audio.speak(q.speakText, q.speakLang || "en"), 250);
      }

      // Bind hint button (shows simple text hint + subtly spins 3D globe toward the continent)
      const hintBtn = document.getElementById("quiz-hint-btn");
      const hintBox = document.getElementById("quiz-hint-box");
      hintBtn.addEventListener("click", () => {
        if (hintBox.classList.contains("hidden")) {
          this.hintUsedCount++;
          this.audio.playSfx("hint");
          hintBox.classList.remove("hidden");
          hintBtn.textContent = "💡 已顯示提示";
          hintBtn.disabled = true;

          // Subtle regional spin clue on 3D globe
          const target = this.placesById.get(q.placeId);
          if (target) {
            this.globe.flyTo(target.lat, target.lon, 3.6, 850);
            this.globe.setHintRegion({ lat: target.lat, lon: target.lon });
          }
        }
      });

      // Bind multiple-choice buttons
      this.bodyEl.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (this.answered) return;
          this.handleAnswer(Number(btn.dataset.idx));
        });
      });

      document.getElementById("quiz-next-btn").addEventListener("click", () => {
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

      if (isCorrect) {
        this.score += 10;
        this.streak++;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;
        this.audio.playSfx("correct");
        this.launchConfetti(28);
        feedbackEl.className = "quiz-feedback is-correct";
        feedbackEl.innerHTML = `<span class="fb-icon">🎉</span><div><strong>好叻呀！答啱了 (+10 ⭐)</strong><p>${q.explain}</p></div>`;
      } else {
        this.streak = 0;
        this.audio.playSfx("wrong");
        feedbackEl.className = "quiz-feedback is-wrong";
        feedbackEl.innerHTML = `<span class="fb-icon">💡</span><div><strong>差少少咋！正確答案係「${q.options[q.answerIndex].label}」</strong><p>${q.explain}</p></div>`;
      }

      this.scoreEl.textContent = this.score;
      this.streakEl.textContent = this.streak;
      this.progressFill.style.width = `${((this.currentIndex + 1) / this.questions.length) * 100}%`;

      // Fly the 3D globe smoothly right to the answer location!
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
            <button class="quiz-next-btn" id="quiz-replay-btn">🔄 再玩一次</button>
            <button class="quiz-secondary-btn" id="quiz-back-globe-btn">🌍 繼續探索 3D 地球</button>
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
