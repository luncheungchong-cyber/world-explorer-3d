/**
 * app.js
 * Main controller connecting:
 * - Seven Continents (七大洲) primary classification & 3D Globe viewports
 * - Cartoon Mascot & Landmark Picture Galleries + Themed Picture Explorer Modal
 * - Kid-friendly Adjustable Font Size (標準 / 大 / 超大) + iPad Touch Drawer
 * - Accurate Inline SVG Flags + Trilingual Pronunciation (English / Cantonese / Mandarin)
 * - Hong Kong Departure Travel Simulator (One-shot animation per click!)
 * - World Knowledge Quiz Mini-Game
 */
(function () {
  const places = window.PLACES_DATA || [];
  const placesById = new Map(places.map((p) => [p.id, p]));
  const HK_AREA = (window.HK_COORDS && window.HK_COORDS.areaKm2) || 1114;

  // Seven Continents Primary Metadata (七大洲作最開初的分類!)
  const SEVEN_CONTINENTS = [
    { id: "亞洲", name: "亞洲", en: "Asia", emoji: "🐼", art: "panda", lat: 30, lon: 112, dist: 2.85, desc: "香港、中國、日本、韓國、泰國、印度..." },
    { id: "歐洲", name: "歐洲", en: "Europe", emoji: "🏰", art: "eiffel", lat: 49, lon: 14, dist: 2.75, desc: "英國、法國、瑞士、意大利、俄羅斯、聖誕老人村..." },
    { id: "北美洲", name: "北美洲", en: "North America", emoji: "🗽", art: "libertyRocket", lat: 46, lon: -100, dist: 2.9, desc: "美國、加拿大、紐約、三藩市、班夫小鎮..." },
    { id: "南美洲", name: "南美洲", en: "South America", emoji: "🦜", art: "toucanSoccer", lat: -16, lon: -56, dist: 2.85, desc: "巴西、里約熱內盧、亞馬遜熱帶雨林..." },
    { id: "非洲", name: "非洲", en: "Africa", emoji: "🦒", art: "safariGiraffe", lat: 12, lon: 30, dist: 2.85, desc: "埃及金字塔、開羅、肯亞野生動物大草原..." },
    { id: "大洋洲", name: "大洋洲", en: "Oceania", emoji: "🦘", art: "kangaroo", lat: -28, lon: 144, dist: 2.8, desc: "澳洲袋鼠樹熊、悉尼歌劇院、紐西蘭皇后鎮..." },
    { id: "南極洲", name: "南極洲", en: "Antarctica", emoji: "🐧", art: "penguinIce", lat: -74, lon: 40, dist: 2.85, desc: "皇帝企鵝、巨大冰山與麥克默多科研站！" }
  ];

  // Themed Picture Explorer Data (更多圖片探索館!)
  const EXPLORE_THEMES = {
    animals: [
      { placeId: "australia", art: "kangaroo", title: "🦘 袋鼠媽媽與寶寶", caption: "澳洲袋鼠數量比人口還多！" },
      { placeId: "australia", art: "koala", title: "🐨 愛睡覺的樹熊", caption: "每天抱著澳洲尤加利樹睡 18 小時！" },
      { placeId: "china", art: "panda", title: "🐼 國寶大熊貓", caption: "中國獨有的可愛黑白圓滾滾國寶！" },
      { placeId: "antarctica", art: "penguinIce", title: "🐧 南極皇帝企鵝", caption: "不怕零下幾十度的冰雪紳士！" },
      { placeId: "kenya", art: "safariGiraffe", title: "🦒 非洲長頸鹿與獅子", caption: "肯亞大草原上看壯觀動物大遷徙！" },
      { placeId: "tai-o", art: "dolphinVillage", title: "🐬 香港中華白海豚", caption: "在大澳坐小船有機會遇見粉紅海豚！" },
      { placeId: "brazil", art: "toucanSoccer", title: "🦜 亞馬遜大嘴鳥", caption: "巴西熱帶雨林裏色彩鮮艷的巨嘴鳥！" },
      { placeId: "queenstown", art: "sheepKiwi", title: "🐑 紐西蘭綿羊與奇異鳥", caption: "綿羊比人還多，還有可愛奇異鳥！" },
      { placeId: "thailand", art: "elephantTemple", title: "🐘 泰國微笑大象", caption: "溫柔聰明的泰國國寶大象！" },
      { placeId: "canada", art: "mapleMoose", title: "🦌 加拿大野生麋鹿", caption: "洛磯山脈森林裏長著大鹿角的麋鹿！" }
    ],
    wonders: [
      { placeId: "china", art: "greatWall", title: "🏯 中國萬里長城", caption: "綿延二萬公里的古代超級城牆！" },
      { placeId: "egypt", art: "pyramidCamel", title: "🔺 埃及大金字塔", caption: "屹立超過四千五百年的沙漠奇蹟！" },
      { placeId: "sydney", art: "operaHouse", title: "⛵ 悉尼歌劇院", caption: "像白色貝殼和大帆船的海港建築！" },
      { placeId: "paris", art: "eiffel", title: "🗼 巴黎艾菲爾鐵塔", caption: "法國地標，夏天還會受熱長高呢！" },
      { placeId: "japan", art: "fuji", title: "🗻 日本富士山", caption: "戴著白雪帽的圓錐形火山聖山！" },
      { placeId: "india", art: "tajMahal", title: "🕌 印度白色泰姬陵", caption: "純白大理石打造的夢幻宮殿！" },
      { placeId: "usa", art: "libertyRocket", title: "🗽 自由女神與太空火箭", caption: "紐約火炬雕像與 NASA 太空發射！" },
      { placeId: "hong-kong", art: "hkHarbour", title: "🚢 香港維多利亞港", caption: "世界三大夜景與百年天星小輪！" }
    ],
    food: [
      { placeId: "hong-kong", art: "dimSum", title: "🥟 香港一盅兩件點心", caption: "蝦餃、燒賣、叉燒包與流沙包！" },
      { placeId: "japan", art: "sushiTrain", title: "🍣 日本新鮮壽司", caption: "三文魚壽司、拉麵與迴轉壽司！" },
      { placeId: "italy", art: "pizzaTower", title: "🍕 意大利薄餅與雪糕", caption: "Pizza、意粉和超滑 Gelato 的故鄉！" },
      { placeId: "france", art: "eiffel", title: "🥐 法國牛角包與馬卡龍", caption: "香噴噴酥脆牛角包和七彩小圓餅！" },
      { placeId: "switzerland", art: "alpsChoco", title: "🍫 瑞士朱古力與芝士", caption: "雪山國度出產最香滑的朱古力！" },
      { placeId: "canada", art: "mapleMoose", title: "🍁 加拿大香甜楓糖漿", caption: "淋在熱鬆餅上吃的天然楓樹糖漿！" }
    ],
    towns: [
      { placeId: "tai-o", art: "dolphinVillage", title: "🏡 香港・大澳水鄉", caption: "建在水面上的東方威尼斯棚屋漁村！" },
      { placeId: "shirakawa-go", art: "snowHouse", title: "⛄ 日本・白川鄉", caption: "屋頂斜斜像薑餅屋的合掌造雪村！" },
      { placeId: "rovaniemi", art: "santaAurora", title: "🎅 芬蘭・聖誕老人村", caption: "北極圈寄聖誕信、看極光坐馴鹿雪橇！" },
      { placeId: "grindelwald", art: "alpsChoco", title: "🚡 瑞士・格林德瓦", caption: "少女峰山腳下如畫的夢幻草坡小鎮！" },
      { placeId: "banff", art: "alpsChoco", title: "🦌 加拿大・班夫小鎮", caption: "寶石藍冰川湖與雪山國家公園小鎮！" },
      { placeId: "mcmurdo", art: "penguinIce", title: "🔬 南極・麥克默多站", caption: "科學家坐巨型紅色雪地車的冰雪小鎮！" }
    ]
  };

  const audio = new window.KidAudioEngine();
  const globeStage = document.getElementById("globe-stage");
  const tooltipEl = document.getElementById("globe-tooltip");
  const infoContent = document.getElementById("info-content");
  const placeListEl = document.getElementById("place-list");
  const passportCountEl = document.getElementById("passport-count");
  const dockHeadingEl = document.getElementById("dock-heading");
  const dockBackBtn = document.getElementById("dock-back-btn");
  const explorerDock = document.getElementById("explorer-dock");

  // Journey HUD elements
  const journeyBanner = document.getElementById("journey-banner");
  const journeyTitle = document.getElementById("journey-route-title");
  const journeyBarFill = document.getElementById("journey-bar-fill");
  const journeyDistLive = document.getElementById("journey-distance-live");
  const journeyTimeLive = document.getElementById("journey-time-live");
  const journeyReplayBtn = document.getElementById("journey-replay-btn");

  let selectedPlace = placesById.get("hong-kong") || places[0];
  let activeTypeFilter = "all";
  let activeContinentFilter = "all";
  let searchQuery = "";
  let activeSpeechLang = "zh-HK";
  let activeTravelMode = null;

  // Initialize 3D Globe
  const globe = new window.WorldGlobeEngine(globeStage, {
    onSelectPlace: (place) => {
      audio.playSfx("pop");
      selectPlace(place, { fly: true });
    },
    onHoverPlace: (place) => {
      if (!place) tooltipEl.classList.add("hidden");
    }
  });
  globe.setPlaces(places);

  globe.overlayCanvas.addEventListener("pointermove", (e) => {
    if (globe.isDragging || !globe.hoveredPlaceId) {
      tooltipEl.classList.add("hidden");
      return;
    }
    const p = placesById.get(globe.hoveredPlaceId);
    if (!p) return;
    const rect = globeStage.getBoundingClientRect();
    const typeLabel = p.isHome ? "出發點" : p.type === "country" ? "國家" : p.type === "city" ? "城市" : "鄉鎮";
    tooltipEl.textContent = `${p.nameZh} (${p.nameEn})・${typeLabel}`;
    tooltipEl.style.left = `${e.clientX - rect.left}px`;
    tooltipEl.style.top = `${e.clientY - rect.top}px`;
    tooltipEl.classList.remove("hidden");
  });

  // One-shot Journey progress ticker & arrival celebration!
  globe.onJourneyTick = (journey) => {
    const pct = Math.round(journey.progress * 100);
    journeyBarFill.style.width = `${pct}%`;
    const curKm = Math.round(journey.distanceKm * journey.progress);
    const verb = journey.mode === "plane" ? "已飛越" : journey.mode === "car" ? "已行駛" : "已航行";
    journeyDistLive.textContent = `${verb} ${curKm.toLocaleString()} / ${journey.distanceKm.toLocaleString()} 公里`;
  };

  globe.onJourneyArrive = (journey) => {
    audio.playSfx("correct");
    journeyDistLive.textContent = `🎉 已順利抵達 ${journey.destPlace.nameZh}！`;
    journeyReplayBtn.classList.remove("hidden");
  };

  // Initialize Quiz Mini-Game
  const quiz = new window.QuizGame({
    audio,
    globe,
    placesById,
    onClose: () => updatePassportUI()
  });

  function matchesContinent(place, contId) {
    if (contId === "all") return true;
    if (place.continent === contId) return true;
    if (Array.isArray(place.extraContinents) && place.extraContinents.includes(contId)) return true;
    return false;
  }

  function formatArea(km2) {
    if (km2 < 10) return `${km2} 平方公里`;
    return `${Math.round(km2).toLocaleString()} km²`;
  }

  function formatHKComparison(place) {
    if (place.isHome) {
      return "🏠 這就是香港本身的面積（1,114 平方公里），是我們的比較基準喔！";
    }
    const ratio = place.areaKm2 / HK_AREA;
    if (ratio >= 1000) {
      return `📏 面積比一比：大約等於 <strong>${Math.round(ratio).toLocaleString()} 個香港</strong> 那麼大！`;
    }
    if (ratio >= 2) {
      return `📏 面積比一比：大約等於 <strong>${ratio.toFixed(1)} 個香港</strong>！`;
    }
    if (ratio >= 0.85) {
      return `📏 面積比一比：大小跟 <strong>1 個香港</strong> 差不多呢！`;
    }
    const inv = Math.round(HK_AREA / Math.max(0.01, place.areaKm2));
    return `📏 面積比一比：比香港細小，1 個香港可以放得下大約 <strong>${inv.toLocaleString()} 個</strong> ${place.nameZh}！`;
  }

  function getTypeLabel(place) {
    if (place.isHome) return { text: "🏠 出發點・城市", cls: "home" };
    if (place.type === "country") return { text: "🏳️ 主要國家", cls: "country" };
    if (place.type === "city") return { text: "🏙️ 主要城市", cls: "city" };
    return { text: "🏡 特色鄉鎮", cls: "town" };
  }

  function updatePassportUI() {
    passportCountEl.textContent = `${globe.visitedIds.size} / ${places.length}`;
  }

  function selectContinent(contId, { flyToCont = true } = {}) {
    activeContinentFilter = contId;
    globe.setFilter(activeTypeFilter, activeContinentFilter);

    // Sync top 7-continents tabs
    document.querySelectorAll(".cont-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.continent === contId);
    });

    if (contId !== "all" && flyToCont) {
      const meta = SEVEN_CONTINENTS.find((c) => c.id === contId);
      if (meta) {
        stopJourney();
        globe.flyTo(meta.lat, meta.lon, meta.dist, 920);
        document.getElementById("btn-auto-spin").classList.remove("active");
      }
    }
    renderPlaceList();
  }

  function renderPlaceList() {
    const q = searchQuery.trim().toLowerCase();

    // Primary Initial View: When on "all" continents with no search & "all" type,
    // show the 7 CONTINENTS Visual Hub Cards first! (七大洲作最開初的分類!)
    const showSevenContinentsHub = activeContinentFilter === "all" && activeTypeFilter === "all" && !q;

    if (showSevenContinentsHub) {
      dockHeadingEl.textContent = "🌏 先揀七大洲開始探險";
      dockBackBtn.classList.add("hidden");

      placeListEl.innerHTML = SEVEN_CONTINENTS.map((c) => {
        const count = places.filter((p) => matchesContinent(p, c.id)).length;
        const artSvg = window.IllustrationKit ? window.IllustrationKit.renderIllustrationHtml(c.art) : "";
        return `
          <button class="continent-hub-card" data-open-cont="${c.id}">
            <div class="cont-hub-art">${artSvg}</div>
            <div class="cont-hub-info">
              <div class="cont-hub-title">${c.emoji} ${c.name} <small style="opacity:0.7;font-size:0.78em;">${c.en}</small></div>
              <div class="cont-hub-desc">${c.desc}</div>
            </div>
            <span class="cont-hub-count">${count} 個地點 ▸</span>
          </button>
        `;
      }).join("");

      placeListEl.querySelectorAll(".continent-hub-card").forEach((card) => {
        card.addEventListener("click", () => {
          audio.playSfx("pop");
          selectContinent(card.dataset.openCont, { flyToCont: true });
        });
      });
      return;
    }

    // Filtered places inside chosen continent / type / search
    if (activeContinentFilter !== "all") {
      const meta = SEVEN_CONTINENTS.find((c) => c.id === activeContinentFilter);
      dockHeadingEl.textContent = meta ? `${meta.emoji} ${meta.name}的地點` : activeContinentFilter;
      dockBackBtn.classList.remove("hidden");
    } else {
      dockHeadingEl.textContent = q ? `🔍 搜尋「${searchQuery}」` : "🗺️ 世界各地地點";
      dockBackBtn.classList.remove("hidden");
    }

    const filtered = places.filter((p) => {
      if (activeTypeFilter !== "all" && p.type !== activeTypeFilter) return false;
      if (!matchesContinent(p, activeContinentFilter)) return false;
      if (q) {
        const hay = `${p.nameZh} ${p.nameEn} ${p.continent} ${p.parentNameZh || ""} ${p.badge || ""} ${(p.funFacts || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      placeListEl.innerHTML = `<div style="padding:22px;text-align:center;color:#9cc2ea;font-size:14px;">這個分類暫時未有地點，試試切換「全部」或其他大洲吧 🌍</div>`;
      return;
    }

    placeListEl.innerHTML = filtered
      .map((p) => {
        const tInfo = p.isHome
          ? { text: "出發點", cls: "home" }
          : p.type === "country"
            ? { text: "國家", cls: "country" }
            : p.type === "city"
              ? { text: "城市", cls: "city" }
              : { text: "鄉鎮", cls: "town" };
        const isSel = selectedPlace && selectedPlace.id === p.id;
        const visitedStar = globe.visitedIds.has(p.id) ? "⭐" : "";
        return `
          <button class="place-item ${isSel ? "selected" : ""}" data-id="${p.id}">
            <span class="place-item-flag">${window.FlagKit ? window.FlagKit.renderFlagHtml(p.flag, "md") : p.flag}</span>
            <div class="place-item-meta">
              <div class="place-item-name">${p.nameZh} ${visitedStar}</div>
              <div class="place-item-sub">${p.nameEn}・${p.continent}</div>
            </div>
            <span class="type-tag ${tInfo.cls}">${tInfo.text}</span>
          </button>
        `;
      })
      .join("");

    placeListEl.querySelectorAll(".place-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = placesById.get(btn.dataset.id);
        if (target) {
          audio.playSfx("pop");
          selectPlace(target, { fly: true });
          explorerDock.classList.remove("open-mobile");
        }
      });
    });
  }

  function startTravelFromHK(place, mode) {
    if (!place || place.isHome) return;
    activeTravelMode = mode;
    audio.playSfx("travel");
    globe.startJourney(place, mode);

    const modeMeta = {
      plane: { emoji: "✈️", name: "飛機" },
      car: { emoji: "🚗", name: "汽車" },
      ship: { emoji: "🚢", name: "郵輪／船" }
    }[mode];
    const info = place.travelFromHK[mode];

    journeyBanner.classList.remove("hidden");
    journeyReplayBtn.classList.add("hidden");
    journeyTitle.textContent = `🏠 香港 ${modeMeta.emoji} ${place.nameZh}（${modeMeta.name}）`;
    journeyTimeLive.textContent = `所需時間：${info.timeText}`;
    if (!info.available) {
      journeyBarFill.style.width = "100%";
      journeyDistLive.textContent = `⚠️ ${info.timeText}`;
    } else {
      journeyBarFill.style.width = "0%";
      journeyDistLive.textContent = `直線距離約 ${place.travelFromHK.distanceKm.toLocaleString()} 公里`;
    }

    infoContent.querySelectorAll(".travel-card").forEach((c) => {
      c.classList.toggle("active-mode", c.dataset.mode === mode);
    });
  }

  function stopJourney() {
    activeTravelMode = null;
    globe.clearJourney();
    journeyBanner.classList.add("hidden");
    journeyReplayBtn.classList.add("hidden");
    infoContent.querySelectorAll(".travel-card").forEach((c) => c.classList.remove("active-mode"));
  }

  function renderInfoPanel(place) {
    const typeInfo = getTypeLabel(place);
    const t = place.travelFromHK;

    // Illustrated cartoon picture cards for this place!
    const galleryItems = window.IllustrationKit ? window.IllustrationKit.getGalleryForPlace(place.id) : [];
    const galleryHtml = galleryItems.length
      ? `
      <div class="section-card">
        <div class="section-title">
          <span>🖼️ 睇圖認識：${place.nameZh}最出名啲乜？</span>
        </div>
        <div class="gallery-grid">
          ${galleryItems
            .map(
              (item) => `
            <div class="gallery-card">
              <div class="gallery-art-box">${window.IllustrationKit.renderIllustrationHtml(item.art)}</div>
              <div class="gallery-title">${item.title}</div>
              <div class="gallery-caption">${item.caption}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      : "";

    const relatedPlaces = [];
    if (place.parentId && placesById.has(place.parentId)) {
      relatedPlaces.push({ place: placesById.get(place.parentId), prefix: "所屬地區：" });
    }
    if (place.childrenIds && place.childrenIds.length) {
      for (const cid of place.childrenIds) {
        if (placesById.has(cid)) {
          const cp = placesById.get(cid);
          const pre = cp.type === "town" ? "🏡 " : "🏙️ ";
          relatedPlaces.push({ place: cp, prefix: pre });
        }
      }
    }

    const relatedHtml = relatedPlaces.length
      ? `
      <div class="section-card">
        <div class="section-title">🗺️ 探索相關國家、城市與鄉鎮</div>
        <div class="related-chips">
          ${relatedPlaces
            .map(
              ({ place: rp, prefix }) =>
                `<button class="related-chip" data-jump-id="${rp.id}">${window.FlagKit ? window.FlagKit.renderFlagHtml(rp.flag, "sm") : rp.flag} ${prefix}${rp.nameZh}</button>`
            )
            .join("")}
        </div>
      </div>`
      : "";

    const renderTravelCard = (mode, icon, label) => {
      const info = t[mode];
      const unavailCls = info.available ? "" : "unavailable";
      const activeCls = activeTravelMode === mode ? "active-mode" : "";
      const cta = place.isHome
        ? ""
        : info.available
          ? `<div class="travel-cta-hint">▶ 按一下：由香港出發飛一次到這裏！</div>`
          : `<div class="travel-cta-hint">🗺️ 按一下：在 3D 地球看看為何不能直達</div>`;
      return `
        <button class="travel-card ${unavailCls} ${activeCls}" data-mode="${mode}">
          <span class="travel-icon">${icon}</span>
          <div class="travel-info">
            <div class="travel-head">
              <span class="travel-mode-name">${label}</span>
              <span class="travel-time-pill">${info.timeText}</span>
            </div>
            <div class="travel-detail">${info.detail}</div>
            ${cta}
          </div>
        </button>
      `;
    };

    infoContent.innerHTML = `
      <!-- Place Hero -->
      <div class="place-hero">
        <div class="hero-top-row">
          <div class="hero-title-group">
            <span class="hero-flag">${window.FlagKit ? window.FlagKit.renderFlagHtml(place.flag, "lg") : place.flag}</span>
            <div>
              <div class="hero-name-zh">${place.nameZh}</div>
              <div class="hero-name-en">${place.nameEn}</div>
            </div>
          </div>
          <span style="font-size:32px;">${place.emoji || "🌍"}</span>
        </div>
        <div class="hero-badges">
          <span class="hero-pill">${typeInfo.text}</span>
          <span class="hero-pill">🌎 ${place.continent}</span>
          ${place.badge ? `<span class="hero-pill gold">${place.badge}</span>` : ""}
        </div>
      </div>

      <!-- Illustrated Cartoon Mascots & Famous Things Gallery -->
      ${galleryHtml}

      <!-- Trilingual Voice Pronunciation -->
      <div class="section-card">
        <div class="section-title">
          <span>🔊 選擇讀音（點按發聲）</span>
        </div>
        <div class="voice-grid">
          <button class="voice-btn" data-lang="en" id="vbtn-en">
            <span class="v-lang">${window.FlagKit ? window.FlagKit.renderFlagHtml("🇬🇧", "sm") : "🇬🇧"} English</span>
            <span class="v-phonetic">${place.nameEn}</span>
          </button>
          <button class="voice-btn" data-lang="zh-HK" id="vbtn-zh-HK">
            <span class="v-lang">${window.FlagKit ? window.FlagKit.renderFlagHtml("🇭🇰", "sm") : "🇭🇰"} 廣東話</span>
            <span class="v-phonetic">${place.jyutping}</span>
          </button>
          <button class="voice-btn" data-lang="zh-CN" id="vbtn-zh-CN">
            <span class="v-lang">${window.FlagKit ? window.FlagKit.renderFlagHtml("🇨🇳", "sm") : "🇨🇳"} 普通話</span>
            <span class="v-phonetic">${place.pinyin}</span>
          </button>
        </div>
        <div class="story-read-row">
          <button class="story-read-btn" id="btn-read-story">🎙️ 用已選語言朗讀趣味介紹</button>
        </div>
        <div class="voice-note" id="voice-status-note">按上面三個按鈕聽英文、廣東話或普通話地名發音！</div>
      </div>

      <!-- Country / Place Basic Data -->
      <div class="section-card">
        <div class="section-title">📊 基本資料小檔案</div>
        <div class="stats-grid">
          <div class="stat-tile">
            <div class="stat-label">📏 面積大小</div>
            <div class="stat-value">${formatArea(place.areaKm2)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">👨‍👩‍👧‍👦 人口</div>
            <div class="stat-value">${place.population}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">🏛️ 首都 / 地區</div>
            <div class="stat-value">${place.capitalOrRegion}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">🗣️ 語言・💰 貨幣</div>
            <div class="stat-value" style="font-size:calc(12.5px * var(--font-scale));">${place.language}</div>
            <div class="stat-sub">${place.currency}</div>
          </div>
        </div>
        <div class="hk-compare-bar">${formatHKComparison(place)}</div>
      </div>

      <!-- Travel From Hong Kong -->
      <div class="section-card">
        <div class="section-title">
          <span>🛫 由香港出發需要幾耐？</span>
          ${!place.isHome ? `<span style="font-size:12px;color:#9edaff;">約 ${t.distanceKm.toLocaleString()} km</span>` : ""}
        </div>
        <div class="travel-cards">
          ${renderTravelCard("plane", "✈️", "坐飛機")}
          ${renderTravelCard("car", "🚗", "坐汽車")}
          ${renderTravelCard("ship", "🚢", "坐郵輪／船")}
        </div>
      </div>

      <!-- Fun Facts -->
      <div class="section-card">
        <div class="section-title">✨ 小朋友必知趣聞</div>
        <ul class="facts-list">
          ${place.funFacts.map((f) => `<li><span>🌟</span><span>${f}</span></li>`).join("")}
        </ul>
      </div>

      ${relatedHtml}
    `;

    // Bind Voice buttons
    const noteEl = document.getElementById("voice-status-note");
    const clearSpeakingState = () => {
      infoContent.querySelectorAll(".voice-btn").forEach((b) => b.classList.remove("speaking"));
    };

    const speakPlaceName = (lang) => {
      activeSpeechLang = lang;
      const text = lang === "en" ? place.nameEn : place.nameZh;
      const btn = document.getElementById(`vbtn-${lang}`);
      const langTitle = lang === "en" ? "英文 (English)" : lang === "zh-HK" ? "中文・廣東話" : "普通話";

      audio.speak(text, lang, {
        onStart: ({ exact }) => {
          clearSpeakingState();
          if (btn) btn.classList.add("speaking");
          if (lang === "zh-HK" && !exact) {
            noteEl.textContent = `🔊 正在朗讀「${text}」（可參考粵拼：${place.jyutping}）`;
          } else {
            noteEl.textContent = `🔊 正在用 ${langTitle} 朗讀：「${text}」`;
          }
        },
        onEnd: () => clearSpeakingState(),
        onFallback: (msg) => {
          noteEl.textContent = msg;
        }
      });
    };

    infoContent.querySelectorAll(".voice-btn").forEach((btn) => {
      btn.addEventListener("click", () => speakPlaceName(btn.dataset.lang));
    });

    document.getElementById("btn-read-story").addEventListener("click", () => {
      const text =
        activeSpeechLang === "en"
          ? place.speechEn
          : activeSpeechLang === "zh-CN"
            ? place.speechZhCN
            : place.speechZhHK;
      const label = activeSpeechLang === "en" ? "English" : activeSpeechLang === "zh-CN" ? "普通話" : "廣東話";
      audio.speak(text, activeSpeechLang, {
        onStart: () => {
          noteEl.textContent = `🎙️ 正在用 ${label} 朗讀 ${place.nameZh} 的趣味介紹...`;
        },
        onEnd: () => {
          noteEl.textContent = `✅ 介紹朗讀完畢！可以試試切換其他語言按鈕喔。`;
        }
      });
    });

    if (!place.isHome) {
      infoContent.querySelectorAll(".travel-card").forEach((card) => {
        card.addEventListener("click", () => {
          startTravelFromHK(place, card.dataset.mode);
        });
      });
    }

    infoContent.querySelectorAll(".related-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = placesById.get(chip.dataset.jumpId);
        if (target) {
          audio.playSfx("pop");
          selectPlace(target, { fly: true });
        }
      });
    });

    infoContent.scrollTop = 0;
  }

  function selectPlace(place, { fly = true } = {}) {
    selectedPlace = place;
    stopJourney();
    globe.setSelected(place.id);
    if (fly) {
      const targetDist = place.type === "town" ? 2.15 : place.type === "city" ? 2.35 : 2.65;
      globe.flyTo(place.lat, place.lon, targetDist, 920);
      document.getElementById("btn-auto-spin").classList.remove("active");
    }
    updatePassportUI();
    renderPlaceList();
    renderInfoPanel(place);
  }

  // ==================== PICTURE EXPLORER MODAL ====================
  const exploreModal = document.getElementById("explore-modal");
  const exploreGrid = document.getElementById("explore-grid");
  let activeExploreTheme = "animals";

  function renderExploreGrid(themeKey) {
    activeExploreTheme = themeKey;
    const list = EXPLORE_THEMES[themeKey] || [];
    exploreGrid.innerHTML = list
      .map((item) => {
        const p = placesById.get(item.placeId);
        if (!p) return "";
        const artSvg = window.IllustrationKit ? window.IllustrationKit.renderIllustrationHtml(item.art) : "";
        const flagHtml = window.FlagKit ? window.FlagKit.renderFlagHtml(p.flag, "sm") : p.flag;
        return `
          <button class="explore-tile" data-go-place="${p.id}">
            <div class="gallery-art-box">${artSvg}</div>
            <div class="gallery-title">${item.title}</div>
            <div class="gallery-caption">${item.caption}</div>
            <div class="explore-tile-place">${flagHtml} <span>前往 ${p.nameZh} ▸</span></div>
          </button>
        `;
      })
      .join("");

    exploreGrid.querySelectorAll(".explore-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const target = placesById.get(tile.dataset.goPlace);
        if (target) {
          exploreModal.classList.add("hidden");
          audio.playSfx("travel");
          selectContinent(target.continent, { flyToCont: false });
          selectPlace(target, { fly: true });
        }
      });
    });
  }

  document.getElementById("open-explore-btn").addEventListener("click", () => {
    audio.playSfx("pop");
    exploreModal.classList.remove("hidden");
    renderExploreGrid(activeExploreTheme);
  });

  document.getElementById("explore-close-btn").addEventListener("click", () => {
    exploreModal.classList.add("hidden");
  });

  document.querySelectorAll(".exp-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      audio.playSfx("pop");
      document.querySelectorAll(".exp-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderExploreGrid(tab.dataset.theme);
    });
  });

  // ==================== WIRE UP GLOBAL CONTROLS ====================
  // Top 7-Continents bar
  document.querySelectorAll(".cont-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      audio.playSfx("pop");
      selectContinent(tab.dataset.continent, { flyToCont: true });
    });
  });

  // Back to 7 Continents hub button
  dockBackBtn.addEventListener("click", () => {
    audio.playSfx("pop");
    activeTypeFilter = "all";
    searchQuery = "";
    document.getElementById("place-search").value = "";
    document.querySelectorAll(".filter-pill").forEach((p) => p.classList.toggle("active", p.dataset.type === "all"));
    selectContinent("all", { flyToCont: false });
  });

  // Sub-type filter pills (全部 / 國家 / 城市 / 鄉鎮)
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      audio.playSfx("pop");
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeTypeFilter = pill.dataset.type;
      globe.setFilter(activeTypeFilter, activeContinentFilter);
      renderPlaceList();
    });
  });

  // Search box
  document.getElementById("place-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPlaceList();
  });

  // Font Size Toggle for Kids & iPad (標準 / 大 / 超大)
  const fontModes = [
    { key: "large", label: "🔠 字體：大" },
    { key: "xlarge", label: "🔠 字體：超大" },
    { key: "normal", label: "🔠 字體：標準" }
  ];
  let fontModeIdx = 0;
  const fontSizeBtn = document.getElementById("font-size-btn");
  fontSizeBtn.addEventListener("click", () => {
    audio.playSfx("pop");
    fontModeIdx = (fontModeIdx + 1) % fontModes.length;
    const mode = fontModes[fontModeIdx];
    document.documentElement.setAttribute("data-font-size", mode.key);
    fontSizeBtn.textContent = mode.label;
  });

  // Mobile / iPad Portrait drawer toggle
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    audio.playSfx("pop");
    explorerDock.classList.toggle("open-mobile");
  });
  document.getElementById("dock-close-mobile").addEventListener("click", () => {
    explorerDock.classList.remove("open-mobile");
  });

  // Globe bottom controls
  document.getElementById("btn-home-hk").addEventListener("click", () => {
    audio.playSfx("pop");
    const hk = placesById.get("hong-kong");
    if (hk) selectPlace(hk, { fly: true });
  });

  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    audio.playSfx("pop");
    globe.zoomBy(-0.45);
  });

  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    audio.playSfx("pop");
    globe.zoomBy(0.45);
  });

  const autoSpinBtn = document.getElementById("btn-auto-spin");
  autoSpinBtn.addEventListener("click", () => {
    const next = !globe.autoRotate;
    globe.setAutoRotate(next);
    autoSpinBtn.classList.toggle("active", next);
  });

  const cloudsBtn = document.getElementById("btn-clouds");
  cloudsBtn.addEventListener("click", () => {
    const next = !globe.showClouds;
    globe.setShowClouds(next);
    cloudsBtn.classList.toggle("active", next);
  });

  document.getElementById("btn-random").addEventListener("click", () => {
    const pool = places.filter((p) => p.id !== selectedPlace.id);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      audio.playSfx("travel");
      selectPlace(pick, { fly: true });
    }
  });

  // One-shot Replay button on journey banner
  journeyReplayBtn.addEventListener("click", () => {
    if (selectedPlace && activeTravelMode) {
      startTravelFromHK(selectedPlace, activeTravelMode);
    }
  });
  document.getElementById("journey-stop-btn").addEventListener("click", stopJourney);

  // Sound FX toggle
  const sfxBtn = document.getElementById("sfx-toggle-btn");
  sfxBtn.addEventListener("click", () => {
    audio.sfxEnabled = !audio.sfxEnabled;
    sfxBtn.textContent = audio.sfxEnabled ? "🔊 音效" : "🔇 靜音";
  });

  // Open Quiz Mini-Game
  document.getElementById("open-quiz-btn").addEventListener("click", () => {
    stopJourney();
    quiz.start();
  });

  // Initial render (Starts on 7 Continents Hub + Hong Kong focused on 3D Globe!)
  updatePassportUI();
  renderPlaceList();
  renderInfoPanel(selectedPlace);
  globe.flyTo(selectedPlace.lat, selectedPlace.lon, 2.85, 700);
})();
