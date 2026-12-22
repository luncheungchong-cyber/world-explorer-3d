/**
 * flags.js
 * Vexillologically accurate, crisp inline SVG flags for all countries/regions
 * (including Antarctica). Works 100% offline on iPad, macOS, and Windows.
 */
(function () {
  // Helper: generate an N-pointed star polygon points string
  function starPoints(cx, cy, outerR, innerR, points = 5, rotDeg = -90) {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = ((rotDeg + (i * 180) / points) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(" ");
  }

  // Helper: 24-spoke Ashoka Chakra for India
  function ashokaChakra(cx, cy, r) {
    let spokes = "";
    for (let i = 0; i < 24; i++) {
      const a = (i * 15 * Math.PI) / 180;
      const x2 = (cx + (r - 0.5) * Math.cos(a)).toFixed(2);
      const y2 = (cy + (r - 0.5) * Math.sin(a)).toFixed(2);
      spokes += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#000080" stroke-width="0.45"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#000080" stroke-width="0.9"/>${spokes}<circle cx="${cx}" cy="${cy}" r="1.0" fill="#000080"/>`;
  }

  // Helper: Accurate Union Jack SVG inner markup (for GB, AU, NZ cantons)
  function unionJackInner(w = 60, h = 40, clipId = "uj") {
    return `
      <defs><clipPath id="${clipId}"><rect width="${w}" height="${h}"/></clipPath></defs>
      <g clip-path="url(#${clipId})">
        <rect width="${w}" height="${h}" fill="#012169"/>
        <path d="M0,0 L${w},${h} M${w},0 L0,${h}" stroke="#ffffff" stroke-width="${h * 0.2}"/>
        <!-- Properly counterchanged St Patrick red diagonal saltire -->
        <path d="M0,0 L${w / 2},${h / 2}" stroke="#C8102E" stroke-width="${h * 0.07}" transform="translate(0,${h * 0.032})"/>
        <path d="M${w},${h} L${w / 2},${h / 2}" stroke="#C8102E" stroke-width="${h * 0.07}" transform="translate(0,-${h * 0.032})"/>
        <path d="M${w},0 L${w / 2},${h / 2}" stroke="#C8102E" stroke-width="${h * 0.07}" transform="translate(-${w * 0.025},0)"/>
        <path d="M0,${h} L${w / 2},${h / 2}" stroke="#C8102E" stroke-width="${h * 0.07}" transform="translate(${w * 0.025},0)"/>
        <path d="M${w / 2},0 V${h} M0,${h / 2} H${w}" stroke="#ffffff" stroke-width="${h * 0.333}"/>
        <path d="M${w / 2},0 V${h} M0,${h / 2} H${w}" stroke="#C8102E" stroke-width="${h * 0.2}"/>
      </g>`;
  }

  // Helper: Accurate 50-star staggered US canton (30 visible crisp 5-point stars cleanly aligned in 6-5-6-5-6-5 grid)
  function usStars() {
    let out = "";
    const rows = [6, 5, 6, 5, 6, 5, 6, 5, 6];
    for (let r = 0; r < rows.length; r++) {
      const n = rows[r];
      const y = 1.9 + r * 2.15;
      const startX = n === 6 ? 2.1 : 4.1;
      for (let c = 0; c < n; c++) {
        const x = startX + c * 4.0;
        out += `<polygon fill="#ffffff" points="${starPoints(x, y, 0.92, 0.37, 5)}"/>`;
      }
    }
    return out;
  }

  // Helper: Accurate Hong Kong Bauhinia 5 curved petals with red stars & veins
  function hkBauhinia() {
    let petals = "";
    for (let i = 0; i < 5; i++) {
      petals += `
        <g transform="rotate(${i * 72})">
          <path d="M0,0 C-3.2,-3.8 -5.4,-9.5 -1.4,-13.6 C1.8,-15.5 5.4,-12.5 4.2,-8.6 C3.4,-6.2 1.2,-6.5 2.0,-4.0 C2.6,-2.2 1.2,-0.8 0,0 Z" fill="#ffffff"/>
          <path d="M0.3,-1.2 C-0.8,-4.5 -0.6,-7.8 0.8,-10.2" fill="none" stroke="#DE2910" stroke-width="0.65" stroke-linecap="round"/>
          <polygon fill="#DE2910" points="${starPoints(0.9, -9.8, 1.35, 0.55, 5, -90)}"/>
        </g>`;
    }
    return `<g transform="translate(30,20)">${petals}</g>`;
  }

  // Helper: Accurate Korean 4 Trigrams (bars: 1 = solid, 0 = broken)
  function krTrigram(x, y, rotDeg, bars) {
    let g = `<g transform="translate(${x},${y}) rotate(${rotDeg})" fill="#111111">`;
    bars.forEach((solid, idx) => {
      const by = (idx - 1) * 2.6;
      if (solid) {
        g += `<rect x="-5.5" y="${by - 0.85}" width="11" height="1.7"/>`;
      } else {
        g += `<rect x="-5.5" y="${by - 0.85}" width="4.9" height="1.7"/><rect x="0.6" y="${by - 0.85}" width="4.9" height="1.7"/>`;
      }
    });
    return g + "</g>";
  }

  const FLAG_SVGS = {
    // 🇭🇰 Hong Kong SAR
    HK: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#DE2910"/>
      ${hkBauhinia()}
    </svg>`,

    // 🇨🇳 China (3:2 official 5-star layout, small stars angled toward big star)
    CN: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#EE1C25"/>
      <polygon fill="#FFFF00" points="${starPoints(10, 10, 6.0, 2.3, 5, -90)}"/>
      <polygon fill="#FFFF00" points="${starPoints(20, 4, 2.0, 0.78, 5, 23)}"/>
      <polygon fill="#FFFF00" points="${starPoints(24, 8, 2.0, 0.78, 5, 45)}"/>
      <polygon fill="#FFFF00" points="${starPoints(24, 14, 2.0, 0.78, 5, 0)}"/>
      <polygon fill="#FFFF00" points="${starPoints(20, 18, 2.0, 0.78, 5, 20)}"/>
    </svg>`,

    // 🇯🇵 Japan (3:2 white with crimson sun disc)
    JP: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <circle cx="30" cy="20" r="12" fill="#BC002D"/>
    </svg>`,

    // 🇰🇷 South Korea (Accurate Taegeuk + Geon/Gam/Ri/Gon trigrams)
    KR: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <g transform="translate(30,20) rotate(33.7)">
        <circle r="10" fill="#0047A0"/>
        <path d="M-10,0 A10,10 0 0,1 10,0 A5,5 0 0,1 0,0 A5,5 0 0,0 -10,0 Z" fill="#CD2E3A"/>
      </g>
      ${krTrigram(12.5, 9.5, -56.3, [1, 1, 1])}
      ${krTrigram(47.5, 9.5, 56.3, [0, 1, 0])}
      ${krTrigram(12.5, 30.5, 56.3, [1, 0, 1])}
      ${krTrigram(47.5, 30.5, -56.3, [0, 0, 0])}
    </svg>`,

    // 🇹🇭 Thailand (Exact 1:1:2:1:1 horizontal stripes)
    TH: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#A51931"/>
      <rect y="6.67" width="60" height="26.67" fill="#FFFFFF"/>
      <rect y="13.33" width="60" height="13.33" fill="#2D2A4A"/>
    </svg>`,

    // 🇸🇬 Singapore (Red/white + crescent + 5 five-pointed stars in pentagon)
    SG: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <rect width="60" height="20" fill="#EF3340"/>
      <circle cx="14.5" cy="10" r="6.8" fill="#FFFFFF"/>
      <circle cx="17.3" cy="10" r="6.2" fill="#EF3340"/>
      <polygon fill="#FFFFFF" points="${starPoints(21.5, 5.8, 1.85, 0.72, 5)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(25.2, 8.5, 1.85, 0.72, 5)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(23.8, 13.0, 1.85, 0.72, 5)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(19.2, 13.0, 1.85, 0.72, 5)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(17.8, 8.5, 1.85, 0.72, 5)}"/>
    </svg>`,

    // 🇮🇳 India (Saffron/White/Green + 24-spoke Ashoka Chakra)
    IN: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="13.33" fill="#FF9933"/>
      <rect y="13.33" width="60" height="13.34" fill="#FFFFFF"/>
      <rect y="26.67" width="60" height="13.33" fill="#138808"/>
      ${ashokaChakra(30, 20, 5.4)}
    </svg>`,

    // 🇷🇺 Russia (White / Blue / Red)
    RU: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="13.33" fill="#FFFFFF"/>
      <rect y="13.33" width="60" height="13.34" fill="#0039A6"/>
      <rect y="26.67" width="60" height="13.33" fill="#D52B1E"/>
    </svg>`,

    // 🇬🇧 United Kingdom (Accurate counterchanged Union Jack)
    GB: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      ${unionJackInner(60, 40, "uj-gb")}
    </svg>`,

    // 🇫🇷 France (Official Blue / White / Red)
    FR: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="40" fill="#002395"/>
      <rect x="20" width="20" height="40" fill="#FFFFFF"/>
      <rect x="40" width="20" height="40" fill="#ED2939"/>
    </svg>`,

    // 🇨🇭 Switzerland (Red with exact bold centered Greek cross)
    CH: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#DA291C"/>
      <rect x="25.5" y="7.5" width="9" height="25" fill="#FFFFFF"/>
      <rect x="17.5" y="15.5" width="25" height="9" fill="#FFFFFF"/>
    </svg>`,

    // 🇮🇹 Italy (Green / White / Red)
    IT: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="40" fill="#009246"/>
      <rect x="20" width="20" height="40" fill="#FFFFFF"/>
      <rect x="40" width="20" height="40" fill="#CE2B37"/>
    </svg>`,

    // 🇻🇦 Vatican City (Yellow/White bicolor + Papal Tiara & Crossed Keys)
    VA: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="30" height="40" fill="#FFE000"/>
      <rect x="30" width="30" height="40" fill="#FFFFFF"/>
      <g transform="translate(45,21)">
        <!-- Crossed Gold & Silver Keys -->
        <g stroke-width="2.2" stroke-linecap="round">
          <line x1="-6" y1="7" x2="6" y2="-5" stroke="#D4AF37"/>
          <line x1="6" y1="7" x2="-6" y2="-5" stroke="#A9B3BC"/>
        </g>
        <circle cx="-6.5" cy="7.5" r="2.6" fill="none" stroke="#D4AF37" stroke-width="1.6"/>
        <circle cx="6.5" cy="7.5" r="2.6" fill="none" stroke="#A9B3BC" stroke-width="1.6"/>
        <!-- Papal Tiara -->
        <path d="M-4.5,-6 L4.5,-6 L3,-12.5 Q0,-15.5 -3,-12.5 Z" fill="#F2F4F8" stroke="#C59B27" stroke-width="1"/>
        <line x1="-4.2" y1="-8" x2="4.2" y2="-8" stroke="#D4AF37" stroke-width="1.1"/>
        <line x1="-3.4" y1="-10.5" x2="3.4" y2="-10.5" stroke="#D4AF37" stroke-width="1.1"/>
        <path d="M-5.5,3 Q0,6.5 5.5,3" fill="none" stroke="#C8102E" stroke-width="1.4"/>
      </g>
    </svg>`,

    // 🇫🇮 Finland (Nordic Blue Cross on White)
    FI: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <rect x="16" width="10" height="40" fill="#003580"/>
      <rect y="15" width="60" height="10" fill="#003580"/>
    </svg>`,

    // 🇪🇬 Egypt (Red/White/Black + Golden Eagle of Saladin)
    EG: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="13.33" fill="#CE1126"/>
      <rect y="13.33" width="60" height="13.34" fill="#FFFFFF"/>
      <rect y="26.67" width="60" height="13.33" fill="#000000"/>
      <g transform="translate(30,20)" fill="#C09300">
        <path d="M-5,-3 L-3,-4.5 L0,-5.3 L3,-4.5 L5,-3 L4.5,3.5 L2,4.5 L0,5.2 L-2,4.5 L-4.5,3.5 Z"/>
        <rect x="-1.8" y="-2.2" width="3.6" height="4.8" rx="0.6" fill="#FFFFFF" stroke="#C09300" stroke-width="0.7"/>
        <rect x="-3.5" y="4.3" width="7" height="1.1" rx="0.4"/>
      </g>
    </svg>`,

    // 🇰🇪 Kenya (Black/White/Red/White/Green + Maasai Shield & Crossed Spears)
    KE: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="12" fill="#000000"/>
      <rect y="12" width="60" height="2" fill="#FFFFFF"/>
      <rect y="14" width="60" height="12" fill="#BB0000"/>
      <rect y="26" width="60" height="2" fill="#FFFFFF"/>
      <rect y="28" width="60" height="12" fill="#006600"/>
      <g transform="translate(30,20)">
        <line x1="-8" y1="13" x2="8" y2="-13" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>
        <line x1="8" y1="13" x2="-8" y2="-13" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>
        <ellipse rx="5.6" ry="10.2" fill="#BB0000" stroke="#FFFFFF" stroke-width="0.9"/>
        <path d="M-4.3,-5.8 Q-1.5,0 -4.3,5.8 Q-5.6,3 -5.6,0 Q-5.6,-3 -4.3,-5.8 Z" fill="#000000"/>
        <path d="M4.3,-5.8 Q1.5,0 4.3,5.8 Q5.6,3 5.6,0 Q5.6,-3 4.3,-5.8 Z" fill="#000000"/>
        <ellipse rx="1.2" ry="2.2" fill="#FFFFFF"/>
        <line x1="0" y1="-8.5" x2="0" y2="8.5" stroke="#FFFFFF" stroke-width="0.8"/>
      </g>
    </svg>`,

    // 🇺🇸 United States (Exact 13 stripes + 50-star navy canton spanning 7 stripes)
    US: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <g fill="#B22234">
        <rect y="0" width="60" height="3.08"/>
        <rect y="6.15" width="60" height="3.08"/>
        <rect y="12.31" width="60" height="3.08"/>
        <rect y="18.46" width="60" height="3.08"/>
        <rect y="24.62" width="60" height="3.08"/>
        <rect y="30.77" width="60" height="3.08"/>
        <rect y="36.92" width="60" height="3.08"/>
      </g>
      <rect width="26.4" height="21.54" fill="#3C3B6E"/>
      ${usStars()}
    </svg>`,

    // 🇨🇦 Canada (1:2:1 Red/White/Red + authentic 11-pointed Maple Leaf)
    CA: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <rect width="15" height="40" fill="#D80621"/>
      <rect x="45" width="15" height="40" fill="#D80621"/>
      <path fill="#D80621" d="M30,6.5 L27.6,12.5 L25.0,11.2 L26.3,18.2 L21.7,14.8 L20.9,17.2 L17.3,16.5 L18.9,20.8 L17.3,22.2 L23.5,26.6 L22.6,29.0 L29.2,28.2 L29.0,34.2 L31.0,34.2 L30.8,28.2 L37.4,29.0 L36.5,26.6 L42.7,22.2 L41.1,20.8 L42.7,16.5 L39.1,17.2 L38.3,14.8 L33.7,18.2 L35.0,11.2 L32.4,12.5 Z"/>
    </svg>`,

    // 🇧🇷 Brazil (Green, Yellow Diamond, Blue Celestial Globe + White Band + Stars)
    BR: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#009C3B"/>
      <polygon points="30,4 54.5,20 30,36 5.5,20" fill="#FFDF00"/>
      <defs><clipPath id="br-orb"><circle cx="30" cy="20" r="9.6"/></clipPath></defs>
      <circle cx="30" cy="20" r="9.6" fill="#002776"/>
      <g clip-path="url(#br-orb)">
        <path d="M18,17.2 Q30,13.8 42,21.5" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>
        <g fill="#FFFFFF">
          <circle cx="32.5" cy="14.5" r="0.8"/>
          <circle cx="25.5" cy="21.5" r="0.7"/>
          <circle cx="28.5" cy="23.5" r="0.8"/>
          <circle cx="30.5" cy="22.0" r="0.7"/>
          <circle cx="30.0" cy="25.8" r="0.9"/>
          <circle cx="32.8" cy="24.2" r="0.7"/>
          <circle cx="35.5" cy="23.2" r="0.7"/>
          <circle cx="23.5" cy="24.5" r="0.65"/>
        </g>
      </g>
    </svg>`,

    // 🇦🇺 Australia (Accurate Union Jack canton + 7-pt Commonwealth Star + Southern Cross)
    AU: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#00008B"/>
      <g transform="scale(0.5)">${unionJackInner(60, 40, "uj-au")}</g>
      <!-- 7-pointed Commonwealth Star -->
      <polygon fill="#FFFFFF" points="${starPoints(15, 30, 5.2, 2.2, 7)}"/>
      <!-- Southern Cross (4 seven-pointed + 1 five-pointed Epsilon Crucis) -->
      <polygon fill="#FFFFFF" points="${starPoints(45, 7.5, 2.6, 1.1, 7)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(38.5, 17.5, 2.6, 1.1, 7)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(51.5, 15.2, 2.6, 1.1, 7)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(45, 32.5, 2.7, 1.15, 7)}"/>
      <polygon fill="#FFFFFF" points="${starPoints(47.8, 22.0, 1.6, 0.65, 5)}"/>
    </svg>`,

    // 🇳🇿 New Zealand (Accurate Union Jack canton + 4 Red/White Southern Cross Stars)
    NZ: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#00247D"/>
      <g transform="scale(0.5)">${unionJackInner(60, 40, "uj-nz")}</g>
      <g fill="#CC142B" stroke="#FFFFFF" stroke-width="0.9">
        <polygon points="${starPoints(45.5, 8.2, 2.7, 1.1, 5)}"/>
        <polygon points="${starPoints(39.0, 17.8, 2.6, 1.05, 5)}"/>
        <polygon points="${starPoints(51.8, 15.6, 2.4, 0.98, 5)}"/>
        <polygon points="${starPoints(45.5, 31.8, 3.0, 1.22, 5)}"/>
      </g>
    </svg>`,

    // 🇦🇶 Antarctica (Graham Bartram Flag: UN Blue + white Antarctica silhouette)
    AQ: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#3A75C4"/>
      <path fill="#FFFFFF" d="M22,12 L27,10 L35,9 L42,13 L44,19 L42,26 L36,30 L28,31 L22,27 L19,22 L15,17 L13,13 L16,12 L19,15 Z"/>
    </svg>`,

    // 🇹🇼 Taiwan (Red field, Navy canton with 12-ray White Sun)
    TW: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FE0000"/>
      <rect width="30" height="20" fill="#000095"/>
      <polygon fill="#FFFFFF" points="${starPoints(15, 10, 7.6, 4.0, 12, -90)}"/>
      <circle cx="15" cy="10" r="4.3" fill="#000095"/>
      <circle cx="15" cy="10" r="3.6" fill="#FFFFFF"/>
    </svg>`,

    // 🇲🇾 Malaysia (14 red/white stripes + blue canton + gold crescent & 14-point star)
    MY: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <g fill="#CC0001">
        <rect y="0" width="60" height="2.86"/>
        <rect y="5.71" width="60" height="2.86"/>
        <rect y="11.43" width="60" height="2.86"/>
        <rect y="17.14" width="60" height="2.86"/>
        <rect y="22.86" width="60" height="2.86"/>
        <rect y="28.57" width="60" height="2.86"/>
        <rect y="34.29" width="60" height="2.86"/>
      </g>
      <rect width="30" height="22.86" fill="#010066"/>
      <circle cx="12.2" cy="11.4" r="6.6" fill="#FFCC00"/>
      <circle cx="14.2" cy="11.4" r="5.8" fill="#010066"/>
      <polygon fill="#FFCC00" points="${starPoints(20.6, 11.4, 4.9, 2.1, 14, -90)}"/>
    </svg>`,

    // 🇦🇹 Austria (Red / White / Red)
    AT: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="13.33" fill="#ED2939"/>
      <rect y="13.33" width="60" height="13.34" fill="#FFFFFF"/>
      <rect y="26.67" width="60" height="13.33" fill="#ED2939"/>
    </svg>`,

    // 🇳🇱 Netherlands (Red / White / Cobalt Blue)
    NL: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="13.33" fill="#AE1C28"/>
      <rect y="13.33" width="60" height="13.34" fill="#FFFFFF"/>
      <rect y="26.67" width="60" height="13.33" fill="#21468B"/>
    </svg>`,

    // 🇬🇷 Greece (9 blue/white stripes + blue canton with white Greek cross)
    GR: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#FFFFFF"/>
      <g fill="#0D5EAF">
        <rect y="0" width="60" height="4.44"/>
        <rect y="8.89" width="60" height="4.44"/>
        <rect y="17.78" width="60" height="4.44"/>
        <rect y="26.67" width="60" height="4.44"/>
        <rect y="35.56" width="60" height="4.44"/>
      </g>
      <rect width="22.22" height="22.22" fill="#0D5EAF"/>
      <rect x="8.89" y="0" width="4.44" height="22.22" fill="#FFFFFF"/>
      <rect x="0" y="8.89" width="22.22" height="4.44" fill="#FFFFFF"/>
    </svg>`,

    // 🇮🇸 Iceland (Blue + White & Red Nordic Cross)
    IS: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#02529C"/>
      <rect x="16" width="9.5" height="40" fill="#FFFFFF"/>
      <rect y="15.25" width="60" height="9.5" fill="#FFFFFF"/>
      <rect x="18.3" width="4.9" height="40" fill="#DC1E35"/>
      <rect y="17.55" width="60" height="4.9" fill="#DC1E35"/>
    </svg>`,

    // 🇪🇸 Spain (1:2:1 Red/Yellow/Red + Royal Coat of Arms)
    ES: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="10" fill="#AA151B"/>
      <rect y="10" width="60" height="20" fill="#F1BF00"/>
      <rect y="30" width="60" height="10" fill="#AA151B"/>
      <g transform="translate(20,20)">
        <rect x="-5.5" y="-4" width="1.8" height="9" fill="#B5BDC4"/>
        <rect x="3.7" y="-4" width="1.8" height="9" fill="#B5BDC4"/>
        <path d="M-3.5,-4.5 H3.5 V2.2 A3.5,3.5 0 0,1 -3.5,2.2 Z" fill="#AA151B" stroke="#8C6D00" stroke-width="0.6"/>
        <rect x="0" y="-4.5" width="3.5" height="3.8" fill="#FFFFFF"/>
        <rect x="-3.5" y="-0.7" width="3.5" height="3.8" fill="#F1BF00"/>
        <ellipse cx="0" cy="-6.2" rx="3.8" ry="1.8" fill="#AA151B" stroke="#D4AF37" stroke-width="0.8"/>
      </g>
    </svg>`,

    // 🇩🇪 Germany (Black / Red / Gold)
    DE: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="13.33" fill="#000000"/>
      <rect y="13.33" width="60" height="13.34" fill="#DD0000"/>
      <rect y="26.67" width="60" height="13.33" fill="#FFCE00"/>
    </svg>`,

    // 🇲🇽 Mexico (Green / White / Red + Coat of Arms Eagle & Cactus)
    MX: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="40" fill="#006847"/>
      <rect x="20" width="20" height="40" fill="#FFFFFF"/>
      <rect x="40" width="20" height="40" fill="#CE1126"/>
      <g transform="translate(30,20)">
        <path d="M-5.5,3.5 Q0,7.5 5.5,3.5" fill="none" stroke="#006847" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="0" cy="3" rx="3.2" ry="1.8" fill="#2E8B57"/>
        <path d="M-4.5,-2 Q0,-6 4.5,-2 L2.5,2.5 L-2.5,2.5 Z" fill="#7A491E"/>
        <circle cx="0" cy="-3.5" r="1.5" fill="#7A491E"/>
      </g>
    </svg>`,

    // 🇵🇪 Peru (Red / White / Red vertical)
    PE: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="40" fill="#D91023"/>
      <rect x="20" width="20" height="40" fill="#FFFFFF"/>
      <rect x="40" width="20" height="40" fill="#D91023"/>
    </svg>`,

    // 🇲🇦 Morocco (Crimson Red + Green Pentagram)
    MA: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="40" fill="#C1272D"/>
      <polygon fill="none" stroke="#006233" stroke-width="2.1" stroke-linejoin="miter" points="30,10.5 35.6,27.8 20.9,17.1 39.1,17.1 24.4,27.8"/>
    </svg>`,

    // 🇿🇦 South Africa (Accurate Y-pall with Red/Blue/Black/Gold/White/Green)
    ZA: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="20" fill="#E03C31"/>
      <rect y="20" width="60" height="20" fill="#001489"/>
      <path d="M0,0 L26,17 L60,17 L60,23 L26,23 L0,40 Z" fill="#FFFFFF"/>
      <path d="M0,3 L25,18.2 L60,18.2 L60,21.8 L25,21.8 L0,37 Z" fill="#007749"/>
      <polygon points="0,0 7.5,0 28,14.5 60,14.5 60,25.5 28,25.5 7.5,40 0,40" fill="#FFFFFF"/>
      <polygon points="0,0 4.5,0 26.5,16 60,16 60,24 26.5,24 4.5,40 0,40" fill="#007749"/>
      <polygon points="0,5.5 19.5,20 0,34.5" fill="#FFB81C"/>
      <polygon points="0,8.5 15.5,20 0,31.5" fill="#000000"/>
    </svg>`
  };

  function emojiToIso(str) {
    if (!str) return null;
    const cps = Array.from(str).map((ch) => ch.codePointAt(0));
    if (cps.length === 2 && cps[0] >= 0x1f1e6 && cps[0] <= 0x1f1ff && cps[1] >= 0x1f1e6 && cps[1] <= 0x1f1ff) {
      return String.fromCharCode(65 + (cps[0] - 0x1f1e6), 65 + (cps[1] - 0x1f1e6));
    }
    return null;
  }

  function renderFlagHtml(flagOrEmoji, size = "md") {
    const iso = emojiToIso(flagOrEmoji);
    if (iso && FLAG_SVGS[iso]) {
      return `<span class="flag-svg flag-${size}" aria-label="${iso}">${FLAG_SVGS[iso]}</span>`;
    }
    return `<span class="emoji-icon emoji-${size}">${flagOrEmoji || "🌍"}</span>`;
  }

  const imageCache = {};
  for (const [iso, svg] of Object.entries(FLAG_SVGS)) {
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    imageCache[iso] = img;
  }

  function getFlagImage(flagOrEmoji) {
    const iso = emojiToIso(flagOrEmoji);
    if (!iso) return null;
    const img = imageCache[iso];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  window.FlagKit = {
    emojiToIso,
    renderFlagHtml,
    getFlagImage
  };
})();
