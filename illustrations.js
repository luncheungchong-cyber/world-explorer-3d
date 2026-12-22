/**
 * illustrations.js
 * Adorable Kid-Friendly Cartoon Picture Cards ("圖片公仔圖鑑")
 * Every destination gets bespoke colorful storybook SVG artwork showing
 * famous animals, landmarks, and treats — e.g. Australia's Kangaroo, Koala,
 * Sydney Opera House & Reef; Antarctica's Emperor Penguin & Iceberg; China's Panda & Great Wall; etc.!
 */
(function () {
  // Reusable charming cartoon SVG illustrations (viewBox 0 0 120 96)
  const ART = {
    kangaroo: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe8c2"/>
      <circle cx="96" cy="20" r="11" fill="#ffd24c"/>
      <path d="M0,74 Q60,64 120,76 L120,96 L0,96 Z" fill="#e69a53"/>
      <!-- Tail -->
      <path d="M46,68 Q22,74 16,58" fill="none" stroke="#c77234" stroke-width="9" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="62" cy="58" rx="18" ry="22" fill="#d9823c"/>
      <ellipse cx="68" cy="60" rx="11" ry="15" fill="#f7c894"/>
      <!-- Cute Joey peeking out of pouch! -->
      <circle cx="71" cy="54" r="6.5" fill="#d9823c"/>
      <ellipse cx="68" cy="46" rx="2.2" ry="4.5" fill="#d9823c"/>
      <ellipse cx="74" cy="46" rx="2.2" ry="4.5" fill="#d9823c"/>
      <circle cx="70" cy="53" r="1.2" fill="#222"/><circle cx="74" cy="53" r="1.2" fill="#222"/>
      <path d="M56,57 Q68,68 79,57" fill="#c77234"/>
      <!-- Head & Ears -->
      <ellipse cx="55" cy="22" rx="4.2" ry="11" transform="rotate(-18 55 22)" fill="#d9823c"/>
      <ellipse cx="66" cy="22" rx="4.2" ry="11" transform="rotate(14 66 22)" fill="#d9823c"/>
      <ellipse cx="62" cy="34" rx="11" ry="9" fill="#d9823c"/>
      <circle cx="66" cy="32" r="2" fill="#222"/>
      <circle cx="73" cy="35" r="2.2" fill="#3a2010"/>
      <circle cx="64" cy="37" r="2.5" fill="#ff9e9e" opacity="0.6"/>
      <!-- Feet -->
      <ellipse cx="62" cy="80" rx="12" ry="4" fill="#b86428"/>
    </svg>`,

    koala: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#d4f3e0"/>
      <!-- Eucalyptus tree branch -->
      <rect x="82" y="6" width="14" height="90" rx="7" fill="#8b6142"/>
      <ellipse cx="26" cy="24" rx="12" ry="6" transform="rotate(-25 26 24)" fill="#4caf6a"/>
      <ellipse cx="104" cy="28" rx="11" ry="5" transform="rotate(20 104 28)" fill="#4caf6a"/>
      <!-- Fluffy Ears -->
      <circle cx="38" cy="34" r="13" fill="#8e9aa8"/>
      <circle cx="38" cy="34" r="7.5" fill="#e6ecf2"/>
      <circle cx="76" cy="34" r="13" fill="#8e9aa8"/>
      <circle cx="76" cy="34" r="7.5" fill="#e6ecf2"/>
      <!-- Body hugging tree -->
      <ellipse cx="62" cy="67" rx="18" ry="19" fill="#8e9aa8"/>
      <ellipse cx="60" cy="69" rx="10" ry="12" fill="#dfe7ef"/>
      <ellipse cx="78" cy="60" rx="11" ry="6" fill="#7c8896"/>
      <!-- Face -->
      <circle cx="57" cy="40" r="17" fill="#9aa6b5"/>
      <ellipse cx="57" cy="42" rx="4.5" ry="6.5" fill="#2c333d"/>
      <circle cx="48" cy="38" r="2.3" fill="#1c2229"/>
      <circle cx="66" cy="38" r="2.3" fill="#1c2229"/>
      <circle cx="44" cy="43" r="3.2" fill="#ff9eb5" opacity="0.55"/>
      <circle cx="70" cy="43" r="3.2" fill="#ff9eb5" opacity="0.55"/>
    </svg>`,

    operaHouse: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#a8e4ff"/>
      <circle cx="24" cy="20" r="10" fill="#ffe159"/>
      <rect y="68" width="120" height="28" fill="#1e88d6"/>
      <path d="M10,78 Q25,73 40,78 T70,78 T100,78" fill="none" stroke="#8ad8ff" stroke-width="2.5"/>
      <!-- Platform -->
      <rect x="14" y="62" width="92" height="8" rx="3" fill="#d9c6a3"/>
      <!-- Iconic White Shell Sails -->
      <path d="M20,62 Q28,32 48,30 Q41,48 44,62 Z" fill="#ffffff" stroke="#d4e6f5" stroke-width="1.5"/>
      <path d="M38,62 Q48,22 72,18 Q62,44 66,62 Z" fill="#ffffff" stroke="#d4e6f5" stroke-width="1.5"/>
      <path d="M62,62 Q73,28 94,26 Q85,46 88,62 Z" fill="#ffffff" stroke="#d4e6f5" stroke-width="1.5"/>
      <path d="M84,62 Q92,40 105,39 Q98,52 100,62 Z" fill="#f3f9ff" stroke="#d4e6f5" stroke-width="1.5"/>
    </svg>`,

    panda: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#d8f7d9"/>
      <!-- Bamboo -->
      <rect x="94" y="8" width="7" height="88" rx="3" fill="#46a852"/>
      <ellipse cx="87" cy="26" rx="9" ry="4" transform="rotate(-25 87 26)" fill="#5cc969"/>
      <ellipse cx="106" cy="40" rx="9" ry="4" transform="rotate(20 106 40)" fill="#5cc969"/>
      <!-- Ears -->
      <circle cx="38" cy="24" r="9.5" fill="#22252b"/>
      <circle cx="76" cy="24" r="9.5" fill="#22252b"/>
      <!-- Body -->
      <ellipse cx="57" cy="70" rx="22" ry="18" fill="#ffffff"/>
      <ellipse cx="38" cy="74" rx="9" ry="10" fill="#22252b"/>
      <ellipse cx="76" cy="74" rx="9" ry="10" fill="#22252b"/>
      <rect x="37" y="54" width="40" height="10" rx="5" fill="#22252b"/>
      <!-- Head -->
      <ellipse cx="57" cy="40" rx="22" ry="19" fill="#ffffff"/>
      <ellipse cx="47" cy="39" rx="6.5" ry="5" transform="rotate(-20 47 39)" fill="#22252b"/>
      <ellipse cx="67" cy="39" rx="6.5" ry="5" transform="rotate(20 67 39)" fill="#22252b"/>
      <circle cx="48" cy="38" r="2.2" fill="#ffffff"/><circle cx="66" cy="38" r="2.2" fill="#ffffff"/>
      <ellipse cx="57" cy="45" rx="3.5" ry="2.4" fill="#22252b"/>
      <path d="M53,49 Q57,53 61,49" fill="none" stroke="#22252b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="41" cy="45" r="3.2" fill="#ff9eb5" opacity="0.6"/>
      <circle cx="73" cy="45" r="3.2" fill="#ff9eb5" opacity="0.6"/>
    </svg>`,

    greatWall: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#cbeeff"/>
      <circle cx="96" cy="20" r="9" fill="#ffda55"/>
      <path d="M0,96 Q28,44 65,68 T120,42 L120,96 Z" fill="#52b368"/>
      <!-- Winding Stone Wall -->
      <path d="M8,88 Q36,52 64,66 T108,34" fill="none" stroke="#d9ccb4" stroke-width="11" stroke-linecap="round"/>
      <path d="M8,88 Q36,52 64,66 T108,34" fill="none" stroke="#9e8f77" stroke-width="11" stroke-dasharray="4 5"/>
      <!-- Watchtower -->
      <rect x="82" y="24" width="22" height="22" rx="2" fill="#c7b699" stroke="#7d6e58" stroke-width="1.5"/>
      <path d="M78,25 L93,14 L108,25 Z" fill="#d94f3d"/>
      <rect x="90" y="32" width="6" height="9" rx="3" fill="#4f4335"/>
    </svg>`,

    hkHarbour: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#172c66"/>
      <circle cx="24" cy="20" r="8" fill="#ffe680"/>
      <!-- Iconic HK Skyline -->
      <rect x="14" y="34" width="14" height="36" fill="#4f75ff"/>
      <polygon points="34,68 44,18 54,68" fill="#5fd3ff"/>
      <rect x="58" y="26" width="16" height="44" fill="#ff7ea8"/>
      <rect x="79" y="36" width="14" height="34" fill="#ffd159"/>
      <rect x="97" y="42" width="13" height="28" fill="#63e6be"/>
      <!-- Victoria Harbour Water -->
      <rect y="68" width="120" height="28" fill="#124e96"/>
      <!-- Cute Star Ferry -->
      <path d="M38,76 L84,76 L79,84 L43,84 Z" fill="#ffffff"/>
      <rect x="44" y="70" width="34" height="6" rx="2" fill="#21a664"/>
      <rect x="58" y="65" width="6" height="5" fill="#ffd54a"/>
    </svg>`,

    dimSum: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#fff0d1"/>
      <!-- Steam wisps -->
      <path d="M40,26 Q35,18 42,12 M60,22 Q55,14 62,8 M80,26 Q75,18 82,12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <!-- Bamboo Steamer -->
      <ellipse cx="60" cy="64" rx="40" ry="18" fill="#c9934b"/>
      <ellipse cx="60" cy="54" rx="40" ry="18" fill="#e6b368" stroke="#b37a32" stroke-width="3"/>
      <!-- 3 Smiling Cute Buns / Dumplings -->
      <circle cx="44" cy="52" r="12" fill="#ffffff"/>
      <circle cx="76" cy="52" r="12" fill="#ffffff"/>
      <circle cx="60" cy="44" r="13" fill="#fff8eb"/>
      <circle cx="56" cy="44" r="1.5" fill="#333"/><circle cx="64" cy="44" r="1.5" fill="#333"/>
      <path d="M57,48 Q60,51 63,48" fill="none" stroke="#333" stroke-width="1.5"/>
    </svg>`,

    fuji: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe4ef"/>
      <circle cx="94" cy="22" r="11" fill="#ff6b7a"/>
      <!-- Mount Fuji -->
      <polygon points="10,82 52,26 68,26 110,82" fill="#4673c2"/>
      <polygon points="52,26 68,26 78,42 69,39 60,45 51,39 42,42" fill="#ffffff"/>
      <rect y="80" width="120" height="16" fill="#54a8e8"/>
      <!-- Cherry Blossoms -->
      <circle cx="24" cy="26" r="7" fill="#ff9ec2"/>
      <circle cx="34" cy="22" r="6" fill="#ffb8d4"/>
      <circle cx="20" cy="36" r="5" fill="#ffb8d4"/>
    </svg>`,

    sushiTrain: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#e1f3ff"/>
      <!-- Cute Shinkansen Bullet Train -->
      <path d="M12,42 Q20,24 44,24 L112,24 L112,48 L12,48 Z" fill="#ffffff" stroke="#c5d9eb" stroke-width="1.5"/>
      <rect x="20" y="38" width="92" height="5" fill="#1d74e8"/>
      <rect x="44" y="29" width="14" height="7" rx="2" fill="#354e75"/>
      <rect x="64" y="29" width="14" height="7" rx="2" fill="#354e75"/>
      <rect x="84" y="29" width="14" height="7" rx="2" fill="#354e75"/>
      <!-- Cute Smiling Sushi -->
      <rect x="34" y="64" width="52" height="20" rx="9" fill="#ffffff" stroke="#e2e2e2"/>
      <path d="M32,68 Q60,54 88,68 L84,74 Q60,64 36,74 Z" fill="#ff7347"/>
      <rect x="54" y="60" width="12" height="24" fill="#23302b"/>
    </svg>`,

    snowHouse: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#1f3b73"/>
      <!-- Falling Snowflakes -->
      <g fill="#ffffff" opacity="0.85">
        <circle cx="20" cy="18" r="2.2"/><circle cx="45" cy="14" r="1.8"/><circle cx="96" cy="20" r="2.5"/><circle cx="80" cy="34" r="1.6"/>
      </g>
      <rect y="74" width="120" height="22" fill="#eef7ff"/>
      <!-- Shirakawa-go Steep Thatched Roof House -->
      <polygon points="24,74 60,20 96,74" fill="#a87646"/>
      <polygon points="24,74 60,20 96,74 88,74 60,32 32,74" fill="#ffffff"/>
      <rect x="42" y="54" width="36" height="22" fill="#fff0cc"/>
      <rect x="54" y="60" width="12" height="12" rx="2" fill="#ffbe3b"/>
    </svg>`,

    eiffel: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe6d4"/>
      <circle cx="26" cy="24" r="10" fill="#ffca57"/>
      <rect y="78" width="120" height="18" fill="#70c47a"/>
      <!-- Eiffel Tower -->
      <path d="M58,12 L62,12 L67,46 L82,80 L71,80 Q60,62 49,80 L38,80 L53,46 Z" fill="#7c6354"/>
      <rect x="46" y="52" width="28" height="4" rx="2" fill="#5e493d"/>
      <rect x="51" y="34" width="18" height="3.5" rx="1.5" fill="#5e493d"/>
      <!-- Cute Croissant -->
      <path d="M84,72 Q96,58 108,72 Q96,78 84,72 Z" fill="#e89a3c" stroke="#ba6f1c" stroke-width="1.5"/>
    </svg>`,

    londonBus: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#d9eeff"/>
      <!-- Big Ben in background -->
      <rect x="86" y="20" width="18" height="62" fill="#d4b377"/>
      <polygon points="86,20 95,6 104,20" fill="#596d82"/>
      <circle cx="95" cy="34" r="6" fill="#ffffff" stroke="#856b3d" stroke-width="1.5"/>
      <!-- Red Double-Decker Bus -->
      <rect x="14" y="32" width="66" height="46" rx="8" fill="#e62e2d"/>
      <rect x="20" y="38" width="16" height="12" rx="2" fill="#bce6ff"/>
      <rect x="40" y="38" width="16" height="12" rx="2" fill="#bce6ff"/>
      <rect x="60" y="38" width="14" height="12" rx="2" fill="#bce6ff"/>
      <rect x="20" y="56" width="16" height="12" rx="2" fill="#bce6ff"/>
      <rect x="40" y="56" width="16" height="12" rx="2" fill="#bce6ff"/>
      <circle cx="28" cy="79" r="7" fill="#2c333d"/><circle cx="28" cy="79" r="3" fill="#ddd"/>
      <circle cx="64" cy="79" r="7" fill="#2c333d"/><circle cx="64" cy="79" r="3" fill="#ddd"/>
    </svg>`,

    pizzaTower: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#fff2cc"/>
      <!-- Leaning Tower of Pisa -->
      <g transform="translate(82,50) rotate(9)">
        <rect x="-11" y="-32" width="22" height="62" rx="3" fill="#f2eadc" stroke="#c9bba3" stroke-width="1.5"/>
        <line x1="-11" y1="-20" x2="11" y2="-20" stroke="#c9bba3" stroke-width="2"/>
        <line x1="-11" y1="-8" x2="11" y2="-8" stroke="#c9bba3" stroke-width="2"/>
        <line x1="-11" y1="4" x2="11" y2="4" stroke="#c9bba3" stroke-width="2"/>
        <line x1="-11" y1="16" x2="11" y2="16" stroke="#c9bba3" stroke-width="2"/>
      </g>
      <!-- Happy Pizza Slice -->
      <polygon points="18,24 62,38 26,80" fill="#ffd154" stroke="#d98c2b" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="34" cy="44" r="5" fill="#e63e32"/>
      <circle cx="46" cy="48" r="4.5" fill="#e63e32"/>
      <circle cx="32" cy="60" r="4.5" fill="#e63e32"/>
      <circle cx="40" cy="57" r="3" fill="#46a852"/>
    </svg>`,

    alpsChoco: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#bfe8ff"/>
      <polygon points="4,84 42,20 76,84" fill="#6f8fa8"/>
      <polygon points="42,20 54,40 42,36 31,42" fill="#ffffff"/>
      <polygon points="48,84 84,16 118,84" fill="#5c7b96"/>
      <polygon points="84,16 97,40 84,35 72,42" fill="#ffffff"/>
      <rect y="74" width="120" height="22" fill="#64c472"/>
      <!-- Red Swiss Mountain Train -->
      <rect x="26" y="60" width="54" height="17" rx="4" fill="#e02b2b"/>
      <rect x="33" y="64" width="11" height="7" rx="1.5" fill="#d9f4ff"/>
      <rect x="48" y="64" width="11" height="7" rx="1.5" fill="#d9f4ff"/>
      <rect x="63" y="64" width="11" height="7" rx="1.5" fill="#d9f4ff"/>
    </svg>`,

    pyramidCamel: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe1a8"/>
      <circle cx="24" cy="22" r="10" fill="#ff9e3d"/>
      <rect y="68" width="120" height="28" fill="#f0ba65"/>
      <!-- Golden Pyramids -->
      <polygon points="16,72 52,22 86,72" fill="#e6a640"/>
      <polygon points="52,22 86,72 62,72" fill="#c78828"/>
      <polygon points="62,72 90,34 114,72" fill="#ebb254"/>
      <!-- Cute Camel -->
      <ellipse cx="44" cy="72" rx="13" ry="8" fill="#b86f30"/>
      <circle cx="44" cy="64" r="6" fill="#b86f30"/>
      <path d="M55,70 Q62,62 63,56" fill="none" stroke="#b86f30" stroke-width="5" stroke-linecap="round"/>
      <circle cx="65" cy="55" r="4.5" fill="#b86f30"/>
      <line x1="37" y1="78" x2="36" y2="88" stroke="#8f531e" stroke-width="3"/>
      <line x1="51" y1="78" x2="52" y2="88" stroke="#8f531e" stroke-width="3"/>
    </svg>`,

    safariGiraffe: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffdfa6"/>
      <circle cx="95" cy="24" r="12" fill="#ff844b"/>
      <rect y="70" width="120" height="26" fill="#c9a544"/>
      <!-- Cute Giraffe -->
      <rect x="44" y="28" width="10" height="44" rx="4" fill="#ffbe3b"/>
      <ellipse cx="38" cy="66" rx="15" ry="9" fill="#ffbe3b"/>
      <circle cx="51" cy="26" r="8" fill="#ffbe3b"/>
      <circle cx="54" cy="25" r="1.7" fill="#222"/>
      <line x1="47" y1="19" x2="46" y2="13" stroke="#9e5a1d" stroke-width="2.5"/>
      <line x1="53" y1="19" x2="54" y2="13" stroke="#9e5a1d" stroke-width="2.5"/>
      <circle cx="48" cy="40" r="2.6" fill="#a85e1e"/><circle cx="50" cy="52" r="2.8" fill="#a85e1e"/>
      <circle cx="38" cy="65" r="3" fill="#a85e1e"/>
      <line x1="30" y1="73" x2="30" y2="88" stroke="#d99726" stroke-width="3.5"/>
      <line x1="46" y1="73" x2="46" y2="88" stroke="#d99726" stroke-width="3.5"/>
    </svg>`,

    libertyRocket: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#182b63"/>
      <circle cx="20" cy="20" r="2" fill="#fff"/><circle cx="102" cy="18" r="2.2" fill="#ffd54a"/><circle cx="88" cy="42" r="1.8" fill="#fff"/>
      <!-- Cute NASA Space Rocket -->
      <path d="M76,20 Q88,32 88,60 L64,60 Q64,32 76,20 Z" fill="#ffffff"/>
      <path d="M76,20 Q82,26 84,33 L68,33 Q70,26 76,20 Z" fill="#ff5454"/>
      <circle cx="76" cy="44" r="6" fill="#52c8ff" stroke="#314a7d" stroke-width="2"/>
      <polygon points="64,52 55,64 64,62" fill="#ff5454"/>
      <polygon points="88,52 97,64 88,62" fill="#ff5454"/>
      <polygon points="70,60 76,78 82,60" fill="#ffb830"/>
      <!-- Statue of Liberty Torch -->
      <rect x="26" y="42" width="14" height="44" rx="4" fill="#57c7a7"/>
      <circle cx="33" cy="36" r="8" fill="#57c7a7"/>
      <path d="M22,30 L28,32 L33,24 L38,32 L44,30" fill="none" stroke="#57c7a7" stroke-width="2.5"/>
      <circle cx="46" cy="24" r="5" fill="#ffd54a"/>
    </svg>`,

    mapleMoose: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe8cc"/>
      <rect y="70" width="120" height="26" fill="#46a3db"/>
      <!-- Big Red Maple Leaf -->
      <path fill="#e32929" d="M36,18 L32,28 L27,26 L29,38 L21,33 L19,38 L13,37 L16,44 L26,51 L25,55 L35,54 L35,64 L38,64 L38,54 L48,55 L47,51 L57,44 L60,37 L54,38 L52,33 L44,38 L46,26 L41,28 Z"/>
      <!-- Cute Moose -->
      <path d="M76,34 Q68,20 74,16 M96,34 Q104,20 98,16" fill="none" stroke="#b5814c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="86" cy="52" rx="14" ry="15" fill="#7d4f28"/>
      <ellipse cx="86" cy="58" rx="11" ry="8" fill="#a67144"/>
      <circle cx="81" cy="46" r="2.2" fill="#111"/><circle cx="91" cy="46" r="2.2" fill="#111"/>
    </svg>`,

    toucanSoccer: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#c9f7d5"/>
      <!-- Tropical Leaf -->
      <ellipse cx="22" cy="76" rx="22" ry="11" transform="rotate(-25 22 76)" fill="#2ca650"/>
      <!-- Colorful Toucan Bird -->
      <ellipse cx="44" cy="54" rx="16" ry="20" fill="#232830"/>
      <ellipse cx="48" cy="48" rx="10" ry="11" fill="#ffe14d"/>
      <path d="M54,40 Q82,38 80,52 Q66,54 54,50 Z" fill="#ff8426"/>
      <path d="M74,42 Q81,43 80,50 L73,50 Z" fill="#222"/>
      <circle cx="48" cy="44" r="3" fill="#222"/><circle cx="49" cy="43" r="1" fill="#fff"/>
      <!-- Soccer Ball -->
      <circle cx="90" cy="70" r="15" fill="#ffffff" stroke="#222" stroke-width="2"/>
      <polygon points="90,63 95,67 93,73 87,73 85,67" fill="#222"/>
    </svg>`,

    matryoshka: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe2eb"/>
      <!-- Cute Russian Matryoshka Nesting Dolls (Big + Medium + Tiny!) -->
      <g transform="translate(36,52)">
        <ellipse cy="12" rx="19" ry="23" fill="#e63746"/>
        <circle cy="-12" r="13" fill="#e63746"/>
        <circle cy="-12" r="8.5" fill="#ffe0bd"/>
        <circle cx="-3" cy="-13" r="1.5" fill="#222"/><circle cx="3" cy="-13" r="1.5" fill="#222"/>
        <circle cx="0" cy="12" r="7" fill="#ffd24c"/>
        <circle cx="0" cy="12" r="3.5" fill="#46a852"/>
      </g>
      <g transform="translate(74,60) scale(0.75)">
        <ellipse cy="12" rx="19" ry="23" fill="#2f80ed"/>
        <circle cy="-12" r="13" fill="#2f80ed"/>
        <circle cy="-12" r="8.5" fill="#ffe0bd"/>
        <circle cx="-3" cy="-13" r="1.5" fill="#222"/><circle cx="3" cy="-13" r="1.5" fill="#222"/>
        <circle cx="0" cy="12" r="7" fill="#ff9ec2"/>
      </g>
      <g transform="translate(100,67) scale(0.5)">
        <ellipse cy="12" rx="19" ry="23" fill="#27ae60"/>
        <circle cy="-12" r="13" fill="#27ae60"/>
        <circle cy="-12" r="8.5" fill="#ffe0bd"/>
      </g>
    </svg>`,

    santaAurora: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#0d224a"/>
      <!-- Dancing Green Aurora Borealis -->
      <path d="M6,26 Q36,8 66,24 T114,18" fill="none" stroke="#42f59e" stroke-width="10" opacity="0.6" stroke-linecap="round"/>
      <path d="M12,34 Q46,16 78,32 T116,26" fill="none" stroke="#62d4ff" stroke-width="6" opacity="0.55" stroke-linecap="round"/>
      <rect y="74" width="120" height="22" fill="#eef7ff"/>
      <!-- Cute Santa Face -->
      <circle cx="60" cy="56" r="17" fill="#ffe0c2"/>
      <path d="M44,56 Q60,82 76,56 Z" fill="#ffffff"/>
      <polygon points="44,46 60,22 76,46" fill="#e62e2d"/>
      <circle cx="60" cy="22" r="4.5" fill="#ffffff"/>
      <rect x="42" y="43" width="36" height="6" rx="3" fill="#ffffff"/>
      <circle cx="54" cy="53" r="2" fill="#222"/><circle cx="66" cy="53" r="2" fill="#222"/>
      <circle cx="60" cy="57" r="2.8" fill="#ff6b6b"/>
    </svg>`,

    penguinIce: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#c7ecff"/>
      <!-- Iceberg -->
      <polygon points="62,76 86,20 112,76" fill="#eef9ff"/>
      <polygon points="86,20 112,76 94,76" fill="#bce2f7"/>
      <rect y="74" width="120" height="22" fill="#2f8fd4"/>
      <ellipse cx="44" cy="78" rx="34" ry="9" fill="#ffffff"/>
      <!-- Adorable Emperor Penguin -->
      <ellipse cx="44" cy="54" rx="16" ry="22" fill="#222b38"/>
      <ellipse cx="44" cy="57" rx="10.5" ry="16" fill="#ffffff"/>
      <circle cx="44" cy="34" r="11" fill="#222b38"/>
      <ellipse cx="40" cy="36" rx="3.2" ry="4" fill="#ffd24c"/>
      <ellipse cx="48" cy="36" rx="3.2" ry="4" fill="#ffd24c"/>
      <circle cx="40" cy="33" r="1.8" fill="#ffffff"/><circle cx="48" cy="33" r="1.8" fill="#ffffff"/>
      <polygon points="41,37 47,37 44,43" fill="#ff8c24"/>
      <ellipse cx="37" cy="75" rx="5.5" ry="2.8" fill="#ff8c24"/>
      <ellipse cx="51" cy="75" rx="5.5" ry="2.8" fill="#ff8c24"/>
    </svg>`,

    elephantTemple: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffeec7"/>
      <!-- Golden Temple -->
      <polygon points="86,18 76,66 96,66" fill="#f2b830"/>
      <rect y="72" width="120" height="24" fill="#67c474"/>
      <!-- Cute Smiling Elephant -->
      <ellipse cx="44" cy="58" rx="22" ry="18" fill="#8b9db0"/>
      <circle cx="58" cy="44" r="14" fill="#99abc0"/>
      <ellipse cx="45" cy="45" rx="10" ry="13" fill="#7d8fa3"/>
      <path d="M70,46 Q82,50 76,64" fill="none" stroke="#99abc0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="62" cy="41" r="2.2" fill="#222"/>
      <rect x="30" y="70" width="8" height="12" rx="3" fill="#7d8fa3"/>
      <rect x="48" y="70" width="8" height="12" rx="3" fill="#7d8fa3"/>
    </svg>`,

    merlion: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#bfefff"/>
      <rect y="72" width="120" height="24" fill="#1c8cd9"/>
      <!-- Water spray arc -->
      <path d="M58,42 Q84,38 98,74" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="5 4" stroke-linecap="round"/>
      <!-- Cute White Merlion Statue -->
      <path d="M36,74 Q30,52 46,42 Q56,42 56,56 Q56,74 36,74 Z" fill="#ffffff" stroke="#c8dceb" stroke-width="2"/>
      <circle cx="48" cy="36" r="12" fill="#ffffff" stroke="#c8dceb" stroke-width="2"/>
      <circle cx="52" cy="34" r="2" fill="#222"/>
    </svg>`,

    tajMahal: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffd9c4"/>
      <rect y="74" width="120" height="22" fill="#63bf73"/>
      <rect x="52" y="74" width="16" height="22" fill="#52b8f5"/>
      <!-- White Marble Taj Mahal -->
      <rect x="30" y="48" width="60" height="26" fill="#ffffff"/>
      <path d="M44,48 Q60,16 76,48 Z" fill="#ffffff"/>
      <rect x="18" y="34" width="6" height="40" fill="#f2f6fa"/>
      <rect x="96" y="34" width="6" height="40" fill="#f2f6fa"/>
      <path d="M52,74 L52,58 Q60,50 68,58 L68,74 Z" fill="#d2dff0"/>
    </svg>`,

    hanbokTower: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#f0e0ff"/>
      <!-- N Seoul Tower -->
      <rect x="84" y="24" width="5" height="58" fill="#8b9ab5"/>
      <rect x="78" y="26" width="17" height="10" rx="3" fill="#ff6b9d"/>
      <!-- Colorful Hanbok Doll -->
      <path d="M22,82 Q44,46 66,82 Z" fill="#ff6b9d"/>
      <path d="M32,48 L56,48 L52,60 L36,60 Z" fill="#ffd54a"/>
      <circle cx="44" cy="36" r="11" fill="#ffe0c2"/>
      <path d="M33,34 Q44,20 55,34 Z" fill="#2c2420"/>
      <circle cx="40" cy="37" r="1.6" fill="#222"/><circle cx="48" cy="37" r="1.6" fill="#222"/>
    </svg>`,

    sheepKiwi: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#c7f0ff"/>
      <path d="M0,68 Q60,54 120,70 L120,96 L0,96 Z" fill="#5ec96e"/>
      <!-- Fluffy Sheep -->
      <g transform="translate(46,60)">
        <circle cx="-12" cy="0" r="10" fill="#ffffff"/>
        <circle cx="0" cy="-6" r="11" fill="#ffffff"/>
        <circle cx="12" cy="0" r="10" fill="#ffffff"/>
        <circle cx="0" cy="6" r="11" fill="#ffffff"/>
        <circle cx="17" cy="-4" r="7.5" fill="#3a3532"/>
        <circle cx="19" cy="-5" r="1.5" fill="#fff"/>
        <rect x="-8" y="12" width="4" height="10" fill="#3a3532"/>
        <rect x="6" y="12" width="4" height="10" fill="#3a3532"/>
      </g>
      <!-- Cute Kiwi Bird -->
      <ellipse cx="92" cy="68" rx="11" ry="9" fill="#9c6b3e"/>
      <line x1="101" y1="68" x2="114" y2="73" stroke="#e6b05c" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="96" cy="65" r="1.5" fill="#111"/>
    </svg>`,

    reefFish: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#1ba8e0"/>
      <path d="M12,96 Q20,64 32,96 M86,96 Q98,58 110,96" fill="#ff7ea8"/>
      <path d="M40,96 Q50,72 60,96" fill="#ffd24c"/>
      <!-- Cute Clownfish -->
      <ellipse cx="58" cy="48" rx="22" ry="13" fill="#ff7326"/>
      <polygon points="36,48 22,36 22,60" fill="#ff7326"/>
      <rect x="46" y="36" width="6" height="24" fill="#ffffff"/>
      <rect x="62" y="36" width="6" height="24" fill="#ffffff"/>
      <circle cx="71" cy="45" r="2.5" fill="#111"/>
      <circle cx="88" cy="28" r="4" fill="#ffffff" opacity="0.55"/>
      <circle cx="96" cy="18" r="2.5" fill="#ffffff" opacity="0.55"/>
    </svg>`,

    dolphinVillage: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#c7f0ff"/>
      <rect y="64" width="120" height="32" fill="#2b9de3"/>
      <!-- Stilt House (棚屋) -->
      <line x1="22" y1="60" x2="22" y2="80" stroke="#7d5634" stroke-width="3"/>
      <line x1="46" y1="60" x2="46" y2="80" stroke="#7d5634" stroke-width="3"/>
      <rect x="16" y="36" width="36" height="24" fill="#d9b07c"/>
      <polygon points="12,38 34,20 56,38" fill="#8f5b3c"/>
      <!-- Cute Pink Dolphin leaping! -->
      <path d="M64,66 Q78,34 102,52 Q88,54 80,68 Z" fill="#ff9ec9"/>
      <circle cx="88" cy="48" r="1.8" fill="#222"/>
    </svg>`,

    taipeiLantern: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#1b2d63"/>
      <!-- Taipei 101 Bamboo-style Tower -->
      <rect x="52" y="12" width="16" height="74" fill="#46c8d6"/>
      <polygon points="48,30 72,30 68,20 52,20" fill="#63e2eb"/>
      <polygon points="48,46 72,46 68,36 52,36" fill="#63e2eb"/>
      <polygon points="48,62 72,62 68,52 52,52" fill="#63e2eb"/>
      <line x1="60" y1="4" x2="60" y2="14" stroke="#ffe169" stroke-width="2.5"/>
      <!-- Floating Red Sky Lanterns (天燈 & 九份紅燈籠) -->
      <ellipse cx="26" cy="34" rx="11" ry="13" fill="#ff544a"/>
      <rect x="21" y="45" width="10" height="4" fill="#ffd24c"/>
      <ellipse cx="94" cy="42" rx="10" ry="12" fill="#ff6b4a"/>
      <rect x="89" y="52" width="10" height="4" fill="#ffd24c"/>
    </svg>`,

    kyotoTorii: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe6d9"/>
      <rect y="74" width="120" height="22" fill="#73bf72"/>
      <!-- Vermilion Torii Gate (京都千本鳥居) -->
      <path d="M18,24 Q60,16 102,24 L98,32 Q60,26 22,32 Z" fill="#e63729"/>
      <rect x="26" y="38" width="68" height="6" fill="#e63729"/>
      <rect x="34" y="28" width="9" height="50" fill="#d92b1e"/>
      <rect x="77" y="28" width="9" height="50" fill="#d92b1e"/>
      <rect x="55" y="26" width="10" height="12" fill="#222"/>
      <!-- Autumn Maple Leaves -->
      <circle cx="20" cy="48" r="5" fill="#ff7338"/><circle cx="102" cy="44" r="6" fill="#ff5c38"/>
    </svg>`,

    guilinKarst: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#d2f4ff"/>
      <!-- Iconic Guilin Karst Limestone Peaks -->
      <path d="M4,66 Q22,12 40,66 Z" fill="#46a87a"/>
      <path d="M32,66 Q56,8 80,66 Z" fill="#3b946a"/>
      <path d="M70,66 Q94,18 118,66 Z" fill="#52b886"/>
      <!-- Li River & Bamboo Raft -->
      <rect y="64" width="120" height="32" fill="#3db5d9"/>
      <rect x="38" y="74" width="44" height="6" rx="3" fill="#c99c52"/>
      <circle cx="58" cy="67" r="4.5" fill="#ffe0bd"/>
      <polygon points="50,65 66,65 58,59" fill="#e6be6a"/>
    </svg>`,

    terracotta: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#f7e3c6"/>
      <rect y="74" width="120" height="22" fill="#c99e6b"/>
      <!-- Cute Row of 3 Terracotta Warriors (兵馬俑) -->
      <g transform="translate(30,52)">
        <rect x="-11" y="-2" width="22" height="28" rx="4" fill="#a87654"/>
        <circle cy="-12" r="9" fill="#c4906c"/>
        <rect x="-4" y="-24" width="8" height="5" rx="2" fill="#6b4a35"/>
        <circle cx="-3" cy="-12" r="1.4" fill="#222"/><circle cx="3" cy="-12" r="1.4" fill="#222"/>
      </g>
      <g transform="translate(60,50)">
        <rect x="-12" y="-2" width="24" height="30" rx="4" fill="#9c6a49"/>
        <circle cy="-13" r="10" fill="#ba8561"/>
        <rect x="-4" y="-26" width="8" height="6" rx="2" fill="#5e402d"/>
        <circle cx="-3.5" cy="-13" r="1.5" fill="#222"/><circle cx="3.5" cy="-13" r="1.5" fill="#222"/>
      </g>
      <g transform="translate(90,52)">
        <rect x="-11" y="-2" width="22" height="28" rx="4" fill="#a87654"/>
        <circle cy="-12" r="9" fill="#c4906c"/>
        <rect x="-4" y="-24" width="8" height="5" rx="2" fill="#6b4a35"/>
        <circle cx="-3" cy="-12" r="1.4" fill="#222"/><circle cx="3" cy="-12" r="1.4" fill="#222"/>
      </g>
    </svg>`,

    twinTowers: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#183366"/>
      <circle cx="96" cy="18" r="7" fill="#ffe680"/>
      <!-- Petronas Twin Towers + Skybridge -->
      <rect x="34" y="24" width="16" height="60" rx="3" fill="#cde6f7"/>
      <polygon points="34,24 42,8 50,24" fill="#eef8ff"/>
      <rect x="70" y="24" width="16" height="60" rx="3" fill="#cde6f7"/>
      <polygon points="70,24 78,8 86,24" fill="#eef8ff"/>
      <rect x="48" y="46" width="24" height="6" fill="#ffd54a"/>
      <rect y="80" width="120" height="16" fill="#3ba868"/>
    </svg>`,

    windmillTulip: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#bfe8ff"/>
      <rect y="68" width="120" height="28" fill="#5ec96e"/>
      <!-- Dutch Windmill -->
      <polygon points="44,72 52,32 68,32 76,72" fill="#c95b3c"/>
      <path d="M52,32 Q60,20 68,32 Z" fill="#4f3b32"/>
      <g transform="translate(60,34)" stroke="#ffffff" stroke-width="4" stroke-linecap="round">
        <line x1="-24" y1="-24" x2="24" y2="24"/>
        <line x1="24" y1="-24" x2="-24" y2="24"/>
      </g>
      <circle cx="60" cy="34" r="4" fill="#ffd54a"/>
      <!-- Colorful Tulips -->
      <circle cx="22" cy="72" r="7" fill="#ff5478"/><rect x="20.5" y="78" width="3" height="12" fill="#2f8f46"/>
      <circle cx="98" cy="72" r="7" fill="#ffd24c"/><rect x="96.5" y="78" width="3" height="12" fill="#2f8f46"/>
    </svg>`,

    santorini: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#8ad8ff"/>
      <circle cx="96" cy="20" r="10" fill="#ffe159"/>
      <rect y="68" width="120" height="28" fill="#0d66c2"/>
      <!-- White Greek Cliff Houses & Iconic Blue Domes -->
      <rect x="18" y="48" width="34" height="24" rx="2" fill="#ffffff"/>
      <path d="M22,48 A13,13 0 0,1 48,48 Z" fill="#1778e0"/>
      <rect x="48" y="38" width="40" height="34" rx="2" fill="#f7fbff"/>
      <path d="M52,38 A16,16 0 0,1 84,38 Z" fill="#1778e0"/>
      <rect x="63" y="50" width="10" height="14" rx="4" fill="#1778e0"/>
    </svg>`,

    fairyCastle: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#cce9ff"/>
      <path d="M0,74 Q60,54 120,76 L120,96 L0,96 Z" fill="#52b86d"/>
      <!-- Neuschwanstein Fairytale Castle -->
      <rect x="34" y="40" width="52" height="34" fill="#ffffff" stroke="#d5e2f0" stroke-width="1.5"/>
      <rect x="24" y="28" width="14" height="46" fill="#f5f9ff"/>
      <polygon points="22,28 31,10 40,28" fill="#2e67c2"/>
      <rect x="82" y="22" width="14" height="52" fill="#f5f9ff"/>
      <polygon points="80,22 89,4 98,22" fill="#2e67c2"/>
      <rect x="52" y="24" width="16" height="22" fill="#f5f9ff"/>
      <polygon points="50,24 60,10 70,24" fill="#e04646"/>
      <path d="M53,74 L53,58 Q60,50 67,58 L67,74 Z" fill="#4f6b8c"/>
    </svg>`,

    geyserIceland: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#19335c"/>
      <!-- Volcano with gentle lava glow & Snow Cap -->
      <polygon points="6,82 36,30 64,82" fill="#4c5c75"/>
      <polygon points="36,30 43,42 36,39 29,42" fill="#ff6b35"/>
      <!-- Spouting Blue Geyser Fountain -->
      <rect y="74" width="120" height="22" fill="#52d0ff"/>
      <path d="M84,76 Q84,30 84,18" stroke="#e0f8ff" stroke-width="10" stroke-linecap="round"/>
      <circle cx="76" cy="22" r="8" fill="#ffffff" opacity="0.9"/>
      <circle cx="92" cy="24" r="7" fill="#ffffff" opacity="0.9"/>
      <circle cx="84" cy="14" r="9" fill="#ffffff"/>
    </svg>`,

    machuLlama: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#bce8ff"/>
      <!-- Andes Cloud Peak & Inca Ruins -->
      <polygon points="6,86 42,20 78,86" fill="#4aa862"/>
      <polygon points="48,86 86,28 118,86" fill="#3a8f50"/>
      <rect x="28" y="58" width="28" height="10" rx="2" fill="#d9ccb4"/>
      <rect x="34" y="48" width="16" height="10" rx="2" fill="#e6dac3"/>
      <!-- Adorable Fluffy Alpaca / Llama (草泥馬) -->
      <ellipse cx="80" cy="68" rx="14" ry="10" fill="#fff7eb"/>
      <rect x="86" y="42" width="10" height="26" rx="5" fill="#fff7eb"/>
      <circle cx="91" cy="42" r="8" fill="#fff7eb"/>
      <ellipse cx="87" cy="33" rx="2.5" ry="6" fill="#fff7eb"/>
      <ellipse cx="95" cy="33" rx="2.5" ry="6" fill="#fff7eb"/>
      <circle cx="90" cy="41" r="1.6" fill="#222"/><circle cx="95" cy="41" r="1.6" fill="#222"/>
      <rect x="72" y="75" width="4" height="11" fill="#e6d6c3"/>
      <rect x="86" y="75" width="4" height="11" fill="#e6d6c3"/>
    </svg>`,

    blueTownCat: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#59b4ff"/>
      <!-- Chefchaouen All-Blue Dreamy Moroccan Houses -->
      <rect x="10" y="24" width="46" height="58" fill="#2e8ce6"/>
      <path d="M22,82 L22,52 Q33,40 44,52 L44,82 Z" fill="#165ea8"/>
      <rect x="56" y="34" width="54" height="48" fill="#46a3f5"/>
      <rect y="78" width="120" height="18" fill="#82caff"/>
      <!-- Cute Orange Cat sitting on Blue Steps -->
      <ellipse cx="82" cy="70" rx="11" ry="9" fill="#ff9e44"/>
      <circle cx="82" cy="58" r="8.5" fill="#ff9e44"/>
      <polygon points="74,54 76,45 81,51" fill="#ff9e44"/>
      <polygon points="90,54 88,45 83,51" fill="#ff9e44"/>
      <circle cx="79" cy="57" r="1.6" fill="#222"/><circle cx="85" cy="57" r="1.6" fill="#222"/>
    </svg>`,

    mayaTaco: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe4b5"/>
      <rect y="72" width="120" height="24" fill="#70bd68"/>
      <!-- Chichen Itza Mayan Stepped Pyramid -->
      <rect x="16" y="60" width="58" height="14" fill="#d9ba8c"/>
      <rect x="24" y="48" width="42" height="12" fill="#e3c598"/>
      <rect x="32" y="36" width="26" height="12" fill="#edd1a6"/>
      <rect x="39" y="26" width="12" height="10" fill="#c9a877"/>
      <!-- Cute Green Cactus -->
      <rect x="92" y="34" width="12" height="40" rx="6" fill="#2e9e52"/>
      <path d="M92,52 H84 V42 M104,48 H112 V38" fill="none" stroke="#2e9e52" stroke-width="7" stroke-linecap="round"/>
      <circle cx="98" cy="31" r="4" fill="#ff5478"/>
    </svg>`,

    hobbitDoor: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#b8ebff"/>
      <!-- Lush Green Hobbit Hill -->
      <path d="M0,96 Q60,10 120,96 Z" fill="#52bd63"/>
      <!-- Iconic Round Hobbit Door -->
      <circle cx="60" cy="64" r="22" fill="#ffd24c" stroke="#8c5a2b" stroke-width="4"/>
      <line x1="60" y1="42" x2="60" y2="86" stroke="#c99322" stroke-width="2"/>
      <circle cx="60" cy="64" r="3.5" fill="#d48c1c"/>
      <circle cx="24" cy="78" r="5" fill="#ff7aa2"/><circle cx="96" cy="78" r="5" fill="#ff9e44"/>
    </svg>`,

    sagrada: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="96" rx="14" fill="#ffe6c7"/>
      <rect y="78" width="120" height="18" fill="#63bf73"/>
      <!-- Gaudi's Colorful Sagrada Familia Spires -->
      <polygon points="24,78 32,20 40,78" fill="#e6a86e"/>
      <polygon points="42,78 51,12 60,78" fill="#d99457"/>
      <polygon points="60,78 69,12 78,78" fill="#d99457"/>
      <polygon points="80,78 88,20 96,78" fill="#e6a86e"/>
      <circle cx="32" cy="18" r="4" fill="#ff5478"/>
      <circle cx="51" cy="10" r="4.5" fill="#46c8ff"/>
      <circle cx="69" cy="10" r="4.5" fill="#ffd54a"/>
      <circle cx="88" cy="18" r="4" fill="#3ce39c"/>
      <rect x="34" y="54" width="52" height="24" fill="#cfa072"/>
    </svg>`
  };

  // Map each place ID to 2–3 adorable visual picture cards!
  const PLACE_GALLERY = {
    "australia": [
      { art: "kangaroo", title: "🦘 袋鼠媽媽與寶寶", caption: "澳洲袋鼠比人口還要多，跳起來超遠！" },
      { art: "koala", title: "🐨 可愛樹熊（無尾熊）", caption: "每天在尤加利樹上睡 18 小時！" },
      { art: "operaHouse", title: "⛵ 悉尼歌劇院", caption: "白色屋頂像大帆船和貝殼！" },
      { art: "reefFish", title: "🐠 大堡礁珊瑚海", caption: "從太空都能看見的超長珊瑚礁！" }
    ],
    "sydney": [
      { art: "operaHouse", title: "⛵ 悉尼歌劇院", caption: "世界最著名的白色帆船歌劇院！" },
      { art: "koala", title: "🐨 塔龍加動物園樹熊", caption: "搭渡輪就能探望樹熊和袋鼠！" }
    ],
    "hong-kong": [
      { art: "hkHarbour", title: "🚢 維多利亞港與天星小輪", caption: "璀璨夜景與百年綠色小輪！" },
      { art: "dimSum", title: "🥟 美味點心一盅兩件", caption: "蝦餃、燒賣、叉燒包好好味！" }
    ],
    "tai-o": [
      { art: "dolphinVillage", title: "🛶 水上棚屋與中華白海豚", caption: "東方威尼斯漁村，出海找粉紅海豚！" },
      { art: "dimSum", title: "🧇 漁村小食與蝦醬", caption: "炭燒雞蛋仔和大澳蝦醬超香！" }
    ],
    "china": [
      { art: "panda", title: "🐼 國寶大熊貓", caption: "圓滾滾黑白大熊貓最愛吃嫩竹子！" },
      { art: "greatWall", title: "🏯 萬里長城", caption: "蜿蜒在高山上的超級歷史奇蹟！" }
    ],
    "beijing": [
      { art: "greatWall", title: "🏯 萬里長城與故宮", caption: "雄偉城牆和近九千間房的紫禁城！" },
      { art: "panda", title: "🐼 北京動物園大熊貓", caption: "可以近距離看可愛熊貓打滾！" }
    ],
    "shanghai": [
      { art: "hkHarbour", title: "🏙️ 東方明珠與摩天大樓", caption: "黃浦江兩岸像科幻世界一樣閃亮！" },
      { art: "dimSum", title: "🥟 爆汁小籠包", caption: "輕輕咬開有香甜湯汁的小籠包！" }
    ],
    "wuzhen": [
      { art: "dolphinVillage", title: "🏮 江南小橋流水", caption: "坐著烏篷船穿梭千年石橋古鎮！" },
      { art: "dimSum", title: "🍵 水鄉傳統糕點", caption: "古色古香的河邊茶館與定勝糕！" }
    ],
    "japan": [
      { art: "fuji", title: "🗻 富士山與櫻花", caption: "戴著白雪帽的聖山與粉紅花雨！" },
      { art: "sushiTrain", title: "🚄 新幹線與壽司", caption: "飛快子彈火車和美味迴轉壽司！" }
    ],
    "tokyo": [
      { art: "sushiTrain", title: "🍣 壽司與高速鐵路", caption: "充滿未來感與動漫的超級城市！" },
      { art: "fuji", title: "🗻 遠眺富士山", caption: "晴天時從高塔就能望見富士山！" }
    ],
    "shirakawa-go": [
      { art: "snowHouse", title: "⛄ 合掌造童話雪屋", caption: "屋頂斜斜像雙手合十，冬天像薑餅屋！" },
      { art: "fuji", title: "🏔️ 日本阿爾卑斯山景", caption: "被群山與白雪包圍的秘境山村！" }
    ],
    "south-korea": [
      { art: "hanbokTower", title: "👘 繽紛韓服與首爾塔", caption: "節日穿漂亮韓服、看璀璨夜景！" },
      { art: "sushiTrain", title: "🍙 紫菜包飯與美食", caption: "香甜草莓和熱騰騰年糕超受歡迎！" }
    ],
    "seoul": [
      { art: "hanbokTower", title: "🗼 N 首爾塔與景福宮", caption: "穿韓服逛古代皇宮免費入場！" }
    ],
    "thailand": [
      { art: "elephantTemple", title: "🐘 泰國大象與金廟", caption: "溫柔的國寶大象和金光閃閃佛寺！" },
      { art: "reefFish", title: "🏝️ 熱帶陽光海灘", caption: "清澈大海、芒果糯米飯與潑水節！" }
    ],
    "bangkok": [
      { art: "elephantTemple", title: "🛺 大皇宮與水上市場", caption: "坐篤篤車和木船買熱帶水果！" }
    ],
    "singapore": [
      { art: "merlion", title: "🦁 噴水魚尾獅", caption: "獅頭魚身的守護神在海灣噴水！" },
      { art: "reefFish", title: "🌿 花園城市與水族館", caption: "超乾淨綠化城市與超大室內瀑布！" }
    ],
    "india": [
      { art: "tajMahal", title: "🕌 純白泰姬陵", caption: "白色大理石打造的夢幻宮殿奇蹟！" },
      { art: "elephantTemple", title: "🐘 印度象與孔雀", caption: "繽紛色彩節與可愛大象朋友！" }
    ],
    "russia": [
      { art: "matryoshka", title: "🪆 俄羅斯套娃", caption: "打開一個娃娃裏面還有好多小娃娃！" },
      { art: "snowHouse", title: "❄️ 冰雪與洋蔥頭教堂", caption: "橫跨 11 個時區的世界最大國家！" }
    ],
    "moscow": [
      { art: "matryoshka", title: "🏰 糖果洋蔥教堂與套娃", caption: "紅場像童話糖果城堡一樣七彩繽紛！" }
    ],
    "uk": [
      { art: "londonBus", title: "🚌 紅色雙層巴士與大笨鐘", caption: "倫敦街頭最經典的紅色大巴士！" },
      { art: "snowHouse", title: "🏰 古老城堡與魔法世界", caption: "足球與哈利波特魔法故事的發源地！" }
    ],
    "london": [
      { art: "londonBus", title: "🎡 大笨鐘與紅色巴士", caption: "還有泰晤士河畔超巨型倫敦眼摩天輪！" }
    ],
    "bourton": [
      { art: "londonBus", title: "🦆 蜂蜜石小橋與模型村", caption: "小鴨子在清澈小河游泳的繪本村莊！" }
    ],
    "france": [
      { art: "eiffel", title: "🗼 艾菲爾鐵塔與牛角包", caption: "每晚整點會閃閃發光的巴黎鐵塔！" }
    ],
    "paris": [
      { art: "eiffel", title: "🥐 光之城巴黎", caption: "參觀羅浮宮、吃酥脆牛角包和馬卡龍！" }
    ],
    "colmar": [
      { art: "eiffel", title: "🌷 彩色木屋小威尼斯", caption: "宮崎駿《哈爾移動城堡》的靈感小鎮！" }
    ],
    "switzerland": [
      { art: "alpsChoco", title: "🏔️ 阿爾卑斯雪山火車", caption: "坐紅色火車開上白雪皚皚的山峰！" }
    ],
    "grindelwald": [
      { art: "alpsChoco", title: "🚡 少女峰夢幻山坡", caption: "草坡小木屋與艾格快線登山纜車！" }
    ],
    "italy": [
      { art: "pizzaTower", title: "🍕 薄餅與比薩斜塔", caption: "形狀像靴子，美食 Pizza 和雪糕的故鄉！" }
    ],
    "rome": [
      { art: "pizzaTower", title: "🏛️ 鬥獸場與意式美食", caption: "擁有三千年歷史的永恆之城！" }
    ],
    "cinque-terre": [
      { art: "pizzaTower", title: "🎨 懸崖彩虹漁村", caption: "五座塗成彩虹色的海邊可愛小村莊！" }
    ],
    "vatican": [
      { art: "tajMahal", title: "⛪ 世界最小城邦國家", caption: "1 小時就能繞全國走完一圈的藝術寶庫！" }
    ],
    "rovaniemi": [
      { art: "santaAurora", title: "🎅 聖誕老人與北極光", caption: "在北極圈寄聖誕卡、看會跳舞的綠極光！" }
    ],
    "egypt": [
      { art: "pyramidCamel", title: "🐪 金字塔與沙漠駱駝", caption: "屹立四千五百年的古代世界大奇蹟！" }
    ],
    "cairo": [
      { art: "pyramidCamel", title: "🔺 吉薩大金字塔", caption: "城市邊就能望見壯觀金字塔和獅身人面像！" }
    ],
    "kenya": [
      { art: "safariGiraffe", title: "🦒 長頸鹿與動物大遷徙", caption: "《獅子王》的非洲野生動物大草原！" }
    ],
    "usa": [
      { art: "libertyRocket", title: "🚀 太空火箭與自由女神", caption: "發射火箭探索太空的 NASA 與 50 州！" }
    ],
    "new-york": [
      { art: "libertyRocket", title: "🗽 自由女神與大蘋果", caption: "法國送給美國的巨型火炬雕像！" }
    ],
    "san-francisco": [
      { art: "hkHarbour", title: "🌉 金門大橋與海獅", caption: "橘紅色壯觀吊橋和爬斜坡的叮噹車！" }
    ],
    "canada": [
      { art: "mapleMoose", title: "🍁 紅楓葉與野生麋鹿", caption: "世界第二大國，香甜楓糖漿的故鄉！" }
    ],
    "toronto": [
      { art: "mapleMoose", title: "🗼 CN 塔與大瀑布", caption: "高塔透明玻璃地板與尼亞加拉大瀑布！" }
    ],
    "banff": [
      { art: "alpsChoco", title: "🦌 冰川湖與雪山小鎮", caption: "翡翠藍露易絲湖和常在街上散步的麋鹿！" }
    ],
    "brazil": [
      { art: "toucanSoccer", title: "🦜 大嘴鳥與足球王國", caption: "亞馬遜雨林神奇動物與五屆世界盃冠軍！" }
    ],
    "rio": [
      { art: "toucanSoccer", title: "🎉 森巴狂歡節與沙灘", caption: "七彩羽毛舞衣和山頂救世基督像！" }
    ],
    "queenstown": [
      { art: "sheepKiwi", title: "🐑 綿羊與奇異鳥 (Kiwi)", caption: "紐西蘭綿羊比人還多，雪山湖景超夢幻！" }
    ],
    "antarctica": [
      { art: "penguinIce", title: "🐧 皇帝企鵝與大冰山", caption: "地球最南端的冰雪王國，住著可愛企鵝！" },
      { art: "santaAurora", title: "🌌 南極光與科學考察站", caption: "來自世界各地的科學家在這裏研究地球氣候！" }
    ],
    "mcmurdo": [
      { art: "penguinIce", title: "🔬 麥克默多南極考察站", caption: "南極最大的科學基地，出門坐雪地車和破冰船！" }
    ],
    "taipei": [
      { art: "taipeiLantern", title: "🏙️ 台北 101 與平溪天燈", caption: "像竹節一樣高的摩天大樓與浪漫天燈！" },
      { art: "dimSum", title: "🧋 夜市美食與珍珠奶茶", caption: "香甜珍珠奶茶、牛肉麵和小籠包超有名！" }
    ],
    "jiufen": [
      { art: "taipeiLantern", title: "🏮 九份紅燈籠山城", caption: "層層疊疊的山坡老街亮起紅燈籠像極了動畫世界！" },
      { art: "dimSum", title: "🍡 Q彈手工芋圓", caption: "邊吃熱呼呼芋圓邊欣賞太平洋山海美景！" }
    ],
    "kyoto": [
      { art: "kyotoTorii", title: "⛩️ 伏見稻荷千本鳥居", caption: "排成橘紅色隧道的上千座古老鳥居！" },
      { art: "fuji", title: "🏯 金閣寺與和服古街", caption: "金光閃閃的古廟與滿街古色古香木屋！" }
    ],
    "yangshuo": [
      { art: "guilinKarst", title: "🛶 桂林山水甲天下", caption: "坐竹筏在青翠尖峰之間漂流像走進水墨畫！" }
    ],
    "xian": [
      { art: "terracotta", title: "🗿 世界第八大奇蹟・兵馬俑", caption: "數千個表情各不相同的古代泥土陶俑武士！" },
      { art: "greatWall", title: "🏯 古長安城牆與絲綢之路", caption: "可以在寬闊的古城牆上騎單車喔！" }
    ],
    "malaysia": [
      { art: "twinTowers", title: "🏙️ 吉隆坡雙子塔", caption: "中間連著高空天橋的世界著名雙塔大樓！" },
      { art: "elephantTemple", title: "🦧 紅毛猩猩與熱帶雨林", caption: "充滿熱帶水果、長鼻猴與美食的多元國度！" }
    ],
    "hallstatt": [
      { art: "alpsChoco", title: "🏔️ 奧地利最美湖畔小鎮", caption: "《魔雪奇緣》艾倫戴爾靈感湖景與千年鹽礦滑梯！" }
    ],
    "netherlands": [
      { art: "windmillTulip", title: "🌷 風車、鬱金香與木屐", caption: "全國單車比人還多，春天開滿七彩花海！" }
    ],
    "giethoorn": [
      { art: "windmillTulip", title: "🚤 沒有馬路的童話羊角村", caption: "出門不開車，人人駕著小船穿過 170 多座木橋！" }
    ],
    "greece": [
      { art: "santorini", title: "🏛️ 雅典衛城與奧運發源地", caption: "現代奧林匹克運動會與希臘神話的誕生地！" }
    ],
    "santorini": [
      { art: "santorini", title: "💙 藍白圓頂愛琴海小鎮", caption: "建在火山懸崖上的夢幻白屋藍頂與世界最美日落！" }
    ],
    "iceland": [
      { art: "geyserIceland", title: "🌋 冰與火之國・間歇泉", caption: "會定時噴出超高熱水柱的天然噴泉與冰川火山！" },
      { art: "santaAurora", title: "🌌 夢幻北極光與藍湖溫泉", caption: "一邊泡暖暖粉藍溫泉，一邊抬頭看極光！" }
    ],
    "spain": [
      { art: "sagrada", title: "⛪ 蓋了百年還沒完工的聖家堂", caption: "建築大師高第設計的童話森林大教堂！" }
    ],
    "fussen": [
      { art: "fairyCastle", title: "🏰 迪士尼原型・新天鵝堡", caption: "坐落阿爾卑斯山上的白色童話夢幻城堡！" }
    ],
    "mexico": [
      { art: "mayaTaco", title: "🔺 瑪雅金字塔與仙人掌", caption: "神奇的奇琴伊察古金字塔、捲餅 Taco 與萬壽菊！" }
    ],
    "machu-picchu": [
      { art: "machuLlama", title: "🦙 雲端天空之城與草泥馬", caption: "藏在安第斯高山雲霧中的古老印加石城與可愛羊駝！" }
    ],
    "chefchaouen": [
      { art: "blueTownCat", title: "🐱 摩洛哥藍色童話山城", caption: "整條小鎮的牆壁和樓梯都是夢幻天藍色，貓咪超愛這裏！" }
    ],
    "cape-town": [
      { art: "penguinIce", title: "🐧 陽光沙灘上的非洲企鵝", caption: "在南非海灘就能看到不怕熱的可愛小企鵝搖擺走路！" },
      { art: "safariGiraffe", title: "⛰️ 桌山纜車與好望角", caption: "山頂平平的像一張大餐桌，還能望見兩大洋交匯！" }
    ],
    "hobbiton": [
      { art: "hobbitDoor", title: "🌿 圓圓門的哈比人童話村", caption: "藏在紐西蘭青翠小山丘裏的 44 座迷你童話木屋！" },
      { art: "sheepKiwi", title: "🐑 綿羊與螢火蟲洞", caption: "到處都是毛茸茸小羊與會發藍光的地下星空洞穴！" }
    ]
  };

  function getGalleryForPlace(placeId) {
    return PLACE_GALLERY[placeId] || [];
  }

  function renderIllustrationHtml(artKey) {
    return ART[artKey] || ART.penguinIce;
  }

  window.IllustrationKit = {
    getGalleryForPlace,
    renderIllustrationHtml
  };
})();
