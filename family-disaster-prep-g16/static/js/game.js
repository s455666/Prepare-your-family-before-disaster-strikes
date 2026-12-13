const I18N = {
  zh: {
    appTitle: "家庭緊急避難包準備衛教小遊戲",
    hpLabel: (hp) => `HP: ${hp} / 10`,
    steps: {
      setup: "1. 家庭與主災難設定",
      pack: "2. 挑選 10 項避難物資",
      sim: "3. 五日生存模擬",
      result: "4. 生存結局與衛教手札"
    },
    setupHeading: "步驟一：設定家庭成員與主要災害",
    setupSubtitle: "不同家庭成員有專屬隱含需求（長者需要處方藥／假牙清潔錠／成人紙尿褲；學生需要安撫桌遊或撲克牌）。",
    familyLabel: "1. 選擇家庭組合",
    disasterLabel: "2. 選擇主要災害（Day 1）",
    toPack: "下一步：挑選物資",
    packHeading: "步驟二：從 50 項物資中挑選恰好 10 項",
    packCounter: (n) => `已選：${n} / 10`,
    packSubtitle: "注意物資類別、適用對象、應對情境與生命權重。某些情境與家庭成員需要特定物資才能化解危機。",
    searchPlaceholder: "搜尋物資名稱...",
    allTypes: "所有類別",
    allTargets: "所有對象",
    autoSuggest: "智慧推薦參考",
    clearBag: "清空重選",
    backSetup: "返回設定",
    startSim: "開始五日生存模擬",
    dayBadge: (d) => `Day ${d} / 5`,
    sidebarBagTitle: "目前避難包物資",
    sidebarLogTitle: "生存日誌",
    debriefHeading: "防災衛教檢討與缺口分析",
    replaySame: "沿用相同設定重玩",
    restartAll: "重新選擇家庭與災害",
    hintSenior: "提示：家庭含長者，建議留意「處方藥」、「假牙清潔錠」或「成人紙尿褲」等長者專屬物資。",
    hintStudent: "提示：家庭含學生／兒童，建議留意「安撫桌遊」或「撲克牌」以穩定情緒。",
    hintCount: (n) => `目前選擇 ${n} 項，需恰好挑選 10 項才能開始模擬。`,
    endings: {
      death: {
        badge: "BAD ENDING",
        title: "生命值歸零：避難準備不足",
        summary: "在連續五天的災害與突發情境中，生命值耗盡。緊急避難包應優先兼顧飲水糧食、照明防護與家庭成員特殊需求。"
      },
      adult_1: {
        badge: "SURVIVAL ENDING",
        title: "成人家庭穩健生還：物資配置得宜",
        summary: "你們成功撐過五天考驗並完成撤離！關鍵物資在停水、停電與避難過程中發揮了關鍵作用。"
      },
      adult_2: {
        badge: "SURVIVAL ENDING",
        title: "成人家庭韌性脫困：冷靜應變過關",
        summary: "憑藉充足的應變策略與避難包物資，你們順利度過災後危機並迎來救援。"
      },
      senior: {
        badge: "ELDER CARE ENDING",
        title: "銀髮照護圓滿生還：守護長者健康",
        summary: "你們不僅撐過五天災害，更妥善照顧了長者的用藥、清潔與行動需求，順利抵達安全避難處。"
      },
      student: {
        badge: "YOUTH CARE ENDING",
        title: "親子安心生還：陪伴孩子度過風暴",
        summary: "在緊繃的防災五日中，你們兼顧安全防護與情緒安撫，讓孩子在混亂環境中仍能保持安心與韌性。"
      }
    }
  },
  en: {
    appTitle: "Family Disaster Preparedness Simulator",
    hpLabel: (hp) => `HP: ${hp} / 10`,
    steps: {
      setup: "1. Family & Disaster Setup",
      pack: "2. Pick 10 Supplies",
      sim: "3. 5-Day Survival",
      result: "4. Ending & Debrief"
    },
    setupHeading: "Step 1: Choose Family Profile & Primary Disaster",
    setupSubtitle: "Different family members have implicit needs (Seniors: prescription meds, denture tablets, adult diapers; Students: comforting board games or playing cards).",
    familyLabel: "1. Select Household Profile",
    disasterLabel: "2. Select Primary Disaster (Day 1)",
    toPack: "Next: Pack Supplies",
    packHeading: "Step 2: Pick Exactly 10 Items from 50 Supplies",
    packCounter: (n) => `Selected: ${n} / 10`,
    packSubtitle: "Consider category, target group, scenario match, and HP weight. Specific items help resolve critical events.",
    searchPlaceholder: "Search item name...",
    allTypes: "All Categories",
    allTargets: "All Targets",
    autoSuggest: "Smart Reference Pack",
    clearBag: "Clear Selection",
    backSetup: "Back to Setup",
    startSim: "Start 5-Day Simulation",
    dayBadge: (d) => `Day ${d} / 5`,
    sidebarBagTitle: "Packed Bag",
    sidebarLogTitle: "Survival Log",
    debriefHeading: "Preparedness Debrief & Gap Analysis",
    replaySame: "Replay Same Setup",
    restartAll: "Change Setup",
    hintSenior: "Tip: Household includes a Senior — consider prescription medicine, denture cleaner, or adult diapers.",
    hintStudent: "Tip: Household includes a Student — consider comforting board games or playing cards for stress relief.",
    hintCount: (n) => `${n} item(s) selected. Pick exactly 10 items to start.`,
    endings: {
      death: {
        badge: "BAD ENDING",
        title: "HP Depleted: Insufficient Preparedness",
        summary: "HP reached zero during the 5-day emergency. Prioritize water, food, lighting/protection, and household-specific essentials."
      },
      adult_1: {
        badge: "SURVIVAL ENDING",
        title: "Adult Household Survival: Balanced Pack",
        summary: "You made it through the 5-day crisis and evacuated safely thanks to well-matched supplies and decisions."
      },
      adult_2: {
        badge: "SURVIVAL ENDING",
        title: "Resilient Recovery: Calm Under Pressure",
        summary: "Steady decisions and practical gear helped your household navigate outages and hazards until rescue."
      },
      senior: {
        badge: "ELDER CARE ENDING",
        title: "Elder-Safe Survival: Health & Dignity Protected",
        summary: "You protected senior health, hygiene, and comfort across five demanding days and reached safety."
      },
      student: {
        badge: "YOUTH CARE ENDING",
        title: "Family & Youth Survival: Calm Through Crisis",
        summary: "Alongside essential survival gear, emotional support helped younger members stay steady through uncertainty."
      }
    }
  }
};

const FAMILY_PROFILES = [
  {
    id: "adult_couple",
    hasSenior: false,
    hasStudent: false,
    zh: { title: "雙薪成人家庭", desc: "兩位具備基本行動能力的成年人，著重飲水、糧食、照明與傷口防護。" },
    en: { title: "Adult Couple", desc: "Two mobile adults; focuses on water, rations, lighting, and basic first aid." }
  },
  {
    id: "with_senior",
    hasSenior: true,
    hasStudent: false,
    zh: { title: "三代同堂（含長者）", desc: "包含行動或慢性病照護需求的長者，需留意處方藥、假牙清潔錠或成人紙尿褲。" },
    en: { title: "Multigenerational (With Senior)", desc: "Includes a senior; pay attention to prescription meds, denture care, or adult diapers." }
  },
  {
    id: "with_student",
    hasSenior: false,
    hasStudent: true,
    zh: { title: "小家庭（含學生／兒童）", desc: "包含就學中的孩子，長期停電或受困時需留意安撫桌遊或撲克牌等情緒支持。" },
    en: { title: "Family With Student", desc: "Includes a student; comforting board games or playing cards help ease stress." }
  },
  {
    id: "full_family",
    hasSenior: true,
    hasStudent: true,
    zh: { title: "全齡家庭（長者＋成人＋學生）", desc: "跨世代組合，最考驗 10 項物資的精準取捨與情境覆蓋度。" },
    en: { title: "Full Household (Senior + Adult + Student)", desc: "Tests smart trade-offs across all age groups within a strict 10-item limit." }
  }
];

const DISASTERS = [
  {
    id: "earthquake",
    scenario: "受困",
    sceneType: "earthquake",
    zh: { title: "強震來襲與建築受困", desc: "劇烈搖晃後門框變形、停電且通訊中斷，需先確保照明、防塵與脫困安全。" },
    en: { title: "Major Earthquake & Trapped", desc: "Aftershocks, power loss, and blocked exits require light, dust protection, and safe rescue signals." }
  },
  {
    id: "typhoon_flood",
    scenario: "停水",
    sceneType: "flood",
    zh: { title: "豪雨成災與自來水停供", desc: "連續豪雨導致積水與水質混濁停水，飲水安全與防潮衛生最為關鍵。" },
    en: { title: "Typhoon Flood & Water Outage", desc: "Heavy rain and water contamination make clean drinking water and hygiene critical." }
  },
  {
    id: "blackout_wave",
    scenario: "停電",
    sceneType: "blackout",
    zh: { title: "大規模停電與極端氣候", desc: "電網中斷使照明、通訊與溫控受限，需妥善分配電力與保暖/降溫物資。" },
    en: { title: "Grid Blackout & Extreme Weather", desc: "Extended power loss affects light, communication, and thermal comfort." }
  },
  {
    id: "evacuation_alert",
    scenario: "避難",
    sceneType: "evacuation",
    zh: { title: "土石流／疏散警戒撤離", desc: "接獲強制疏散通知，必須攜帶輕量且高價值的避難包前往收容所。" },
    en: { title: "Mandatory Evacuation Alert", desc: "Rapid departure to a shelter requires compact, high-utility essentials." }
  }
];

const EXTRA_EVENTS = [
  {
    id: "ev_water_shortage",
    scenario: "停水",
    sceneType: "water_shortage",
    zh: {
      title: "供水中斷第 48 小時",
      desc: "社區儲水槽見底，家人開始出現口渴與疲倦。",
      c1: "動用避難包中的飲水／飲食補給",
      c2: "節制飲水並等待供水恢復"
    },
    en: {
      title: "48 Hours Without Running Water",
      desc: "Community tanks are nearly empty and dehydration becomes a risk.",
      c1: "Use packed water / food rations",
      c2: "Ration strictly and wait for supply"
    },
    matchFn: (item) => item.scenario === "停水" || item.type === "飲食"
  },
  {
    id: "ev_night_blackout",
    scenario: "停電",
    sceneType: "night_blackout",
    zh: {
      title: "伸手不見五指的深夜停電",
      desc: "夜晚毫無路燈與室內照明，移動時容易絆倒或發生碰撞。",
      c1: "使用照明或防護裝備安全行動",
      c2: "摸黑原地摸索前進"
    },
    en: {
      title: "Pitch-Black Night Outage",
      desc: "Zero indoor or street lighting increases fall and injury hazards.",
      c1: "Use lighting or protective gear",
      c2: "Move carefully in the dark"
    },
    matchFn: (item) => item.scenario === "停電" || item.type === "裝備" || item.type === "防護"
  },
  {
    id: "ev_aftershock_dust",
    scenario: "受困",
    sceneType: "aftershock",
    zh: {
      title: "餘震與粉塵瀰漫",
      desc: "餘震震落天花板粉塵，室內空氣混濁且有擦傷風險。",
      c1: "使用防護、醫療或衛生用品應對",
      c2: "僅以衣物掩鼻硬撐"
    },
    en: {
      title: "Aftershocks & Heavy Dust",
      desc: "Falling debris and dust create respiratory and minor injury risks.",
      c1: "Use protection, medical, or hygiene items",
      c2: "Cover mouth with cloth and endure"
    },
    matchFn: (item) => item.scenario === "受困" || item.type === "防護" || item.type === "醫療" || item.type === "衛生"
  },
  {
    id: "ev_senior_care",
    scenario: "避難",
    sceneType: "senior_care",
    zh: {
      title: "長者身體不適與照護需求",
      desc: "環境變動讓長者出現血壓波動、口腔不適或如廁不便。",
      c1: "提供長者專屬照護／醫療／衛生用品",
      c2: "安撫休息並密切觀察狀況"
    },
    en: {
      title: "Senior Health & Care Need",
      desc: "Stress and environmental changes affect senior medication, hygiene, or comfort.",
      c1: "Provide senior / medical / hygiene supplies",
      c2: "Rest quietly and monitor closely"
    },
    matchFn: (item) => item.target === "長者" || item.type === "醫療" || item.type === "衛生"
  },
  {
    id: "ev_student_stress",
    scenario: "避難",
    sceneType: "student_stress",
    zh: {
      title: "孩子因連日警報感到焦慮",
      desc: "連續警報與陌生環境讓學生坐立難安、難以入睡。",
      c1: "拿出安撫桌遊／撲克牌或安撫物陪伴",
      c2: "口頭鼓勵孩子保持冷靜"
    },
    en: {
      title: "Student Anxiety During Crisis",
      desc: "Repeated alerts and unfamiliar surroundings make younger members uneasy.",
      c1: "Use board game, playing cards, or comfort item",
      c2: "Offer verbal reassurance and stay close"
    },
    matchFn: (item) => item.target === "學生" || item.type === "安撫"
  },
  {
    id: "ev_rescue_check",
    scenario: "避難",
    sceneType: "rescue",
    zh: {
      title: "Day 5 搜救與撤離路線確認",
      desc: "搜救隊與撤離引導人員抵達附近區域，需完成身分確認與安全轉移。",
      c1: "出示證件／善用裝備順利撤離",
      c2: "跟隨引導隊伍步行撤離"
    },
    en: {
      title: "Day 5 Rescue & Evacuation Check",
      desc: "Rescue teams arrive nearby; verification and safe movement are essential.",
      c1: "Use ID/documents or gear for smooth evacuation",
      c2: "Follow guides on foot to safety"
    },
    matchFn: (item) => item.type === "證件" || item.scenario === "避難" || item.type === "裝備"
  }
];

function renderSceneArt(sceneType) {
  const artMap = {
    earthquake: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#e6ece8"/>
      <polygon points="24,78 80,28 136,78" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>
      <rect x="44" y="54" width="72" height="24" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <path d="M18 92 L38 84 L58 96 L80 83 L102 96 L124 84 L144 92" fill="none" stroke="#b45309" stroke-width="3"/>
    </svg>`,
    flood: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#dbeafe"/>
      <polygon points="34,64 80,26 126,64" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>
      <rect x="48" y="64" width="64" height="16" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2"/>
      <path d="M0 84 Q20 76 40 84 T80 84 T120 84 T160 84 L160 112 L0 112 Z" fill="#3b82f6" opacity="0.85"/>
    </svg>`,
    blackout: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#1e293b"/>
      <circle cx="118" cy="30" r="14" fill="#fde68a"/>
      <polygon points="36,88 74,48 112,88" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="56" cy="72" r="4" fill="#fbbf24"/>
    </svg>`,
    evacuation: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#fef3c7"/>
      <path d="M10 92 Q55 56 150 42 L150 112 L10 112 Z" fill="#d97706" opacity="0.25"/>
      <rect x="56" y="42" width="48" height="44" rx="8" fill="#1d5c4e"/>
      <rect x="68" y="34" width="24" height="10" rx="4" fill="#15473c"/>
      <line x1="80" y1="54" x2="80" y2="74" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <line x1="70" y1="64" x2="90" y2="64" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    water_shortage: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#e0f2fe"/>
      <path d="M80 22 C80 22 52 56 52 74 C52 90 64.5 100 80 100 C95.5 100 108 90 108 74 C108 56 80 22 80 22 Z" fill="#0284c7" opacity="0.25" stroke="#0369a1" stroke-width="2.5"/>
      <text x="80" y="78" text-anchor="middle" font-size="16" font-weight="bold" fill="#0369a1">H2O</text>
    </svg>`,
    night_blackout: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#0f172a"/>
      <polygon points="52,56 128,26 128,86" fill="#fef08a" opacity="0.28"/>
      <rect x="30" y="48" width="24" height="16" rx="4" fill="#f59e0b"/>
    </svg>`,
    aftershock: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#f1f5f9"/>
      <polyline points="20,64 46,42 70,74 96,36 122,68 142,50" fill="none" stroke="#dc2626" stroke-width="3"/>
    </svg>`,
    senior_care: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#ecfdf5"/>
      <circle cx="80" cy="56" r="26" fill="#10b981" opacity="0.2"/>
      <path d="M80 38 V74 M62 56 H98" stroke="#047857" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
    student_stress: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#fdf4ff"/>
      <rect x="46" y="34" width="32" height="44" rx="5" fill="#fff" stroke="#7e22ce" stroke-width="2.5"/>
      <rect x="82" y="34" width="32" height="44" rx="5" fill="#fae8ff" stroke="#7e22ce" stroke-width="2.5"/>
    </svg>`,
    rescue: `<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="112" fill="#ecfeff"/>
      <circle cx="80" cy="56" r="28" fill="#0891b2" opacity="0.18" stroke="#0e7490" stroke-width="2.5"/>
      <polyline points="66,57 76,67 96,46" fill="none" stroke="#0e7490" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };
  return artMap[sceneType] || artMap.evacuation;
}

const state = {
  lang: "zh",
  step: "setup",
  data: null,
  familyId: null,
  disasterId: null,
  selectedIds: new Set(),
  hp: 10,
  day: 1,
  events: [],
  currentEvent: null,
  logs: [],
  rescueEarly: false
};

function t(key, ...args) {
  const val = I18N[state.lang][key];
  return typeof val === "function" ? val(...args) : val;
}

function getFamily() {
  return FAMILY_PROFILES.find((f) => f.id === state.familyId) || null;
}

function getDisaster() {
  return DISASTERS.find((d) => d.id === state.disasterId) || null;
}

function getSelectedItems() {
  if (!state.data) return [];
  return state.data.items.filter((it) => state.selectedIds.has(it.id));
}

function updateTopbar() {
  document.getElementById("app-title").textContent = t("appTitle");
  document.getElementById("hp-display").textContent = t("hpLabel", state.hp);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  ["setup", "pack", "sim", "result"].forEach((s) => {
    const el = document.getElementById(`step-${s}`);
    el.textContent = I18N[state.lang].steps[s];
    el.classList.toggle("active", state.step === s);
    document.getElementById(`panel-${s}`).classList.toggle("hidden", state.step !== s);
  });
}

function renderSetup() {
  document.getElementById("setup-heading").textContent = t("setupHeading");
  document.getElementById("setup-subtitle").textContent = t("setupSubtitle");
  document.getElementById("family-label").textContent = t("familyLabel");
  document.getElementById("disaster-label").textContent = t("disasterLabel");
  document.getElementById("btn-to-pack").textContent = t("toPack");

  const famBox = document.getElementById("family-options");
  famBox.innerHTML = "";
  FAMILY_PROFILES.forEach((f) => {
    const div = document.createElement("div");
    div.className = `option-card ${state.familyId === f.id ? "selected" : ""}`;
    div.innerHTML = `<div class="option-title">${f[state.lang].title}</div><div class="option-desc">${f[state.lang].desc}</div>`;
    div.onclick = () => {
      state.familyId = f.id;
      renderSetup();
    };
    famBox.appendChild(div);
  });

  const disBox = document.getElementById("disaster-options");
  disBox.innerHTML = "";
  DISASTERS.forEach((d) => {
    const div = document.createElement("div");
    div.className = `option-card ${state.disasterId === d.id ? "selected" : ""}`;
    div.innerHTML = `<div class="option-title">${d[state.lang].title}</div><div class="option-desc">${d[state.lang].desc}</div>`;
    div.onclick = () => {
      state.disasterId = d.id;
      renderSetup();
    };
    disBox.appendChild(div);
  });

  const ready = Boolean(state.familyId && state.disasterId);
  document.getElementById("btn-to-pack").disabled = !ready;
  document.getElementById("setup-status").textContent = ready
    ? `${getFamily()[state.lang].title} × ${getDisaster()[state.lang].title}`
    : "";
}

function populateFilterOptions() {
  const typeSel = document.getElementById("filter-type");
  const targetSel = document.getElementById("filter-target");
  const prevType = typeSel.value;
  const prevTarget = targetSel.value;

  const types = [...new Set(state.data.items.map((i) => i.type))];
  const targets = [...new Set(state.data.items.map((i) => i.target))];

  typeSel.innerHTML = `<option value="">${t("allTypes")}</option>` + types.map((tp) => `<option value="${tp}">${tp}</option>`).join("");
  targetSel.innerHTML = `<option value="">${t("allTargets")}</option>` + targets.map((tg) => `<option value="${tg}">${tg}</option>`).join("");

  typeSel.value = prevType;
  targetSel.value = prevTarget;
  document.getElementById("item-search").placeholder = t("searchPlaceholder");
}

function renderPack() {
  document.getElementById("pack-heading").textContent = t("packHeading");
  document.getElementById("pack-subtitle").textContent = t("packSubtitle");
  document.getElementById("btn-auto-suggest").textContent = t("autoSuggest");
  document.getElementById("btn-clear-bag").textContent = t("clearBag");
  document.getElementById("btn-back-setup").textContent = t("backSetup");
  document.getElementById("btn-start-sim").textContent = t("startSim");

  populateFilterOptions();

  const q = document.getElementById("item-search").value.trim().toLowerCase();
  const fType = document.getElementById("filter-type").value;
  const fTarget = document.getElementById("filter-target").value;

  const filtered = state.data.items.filter((item) => {
    const matchQ = !q || item.name.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
    const matchType = !fType || item.type === fType;
    const matchTarget = !fTarget || item.target === fTarget;
    return matchQ && matchType && matchTarget;
  });

  const grid = document.getElementById("items-grid");
  grid.innerHTML = "";
  filtered.forEach((item) => {
    const picked = state.selectedIds.has(item.id);
    const tile = document.createElement("div");
    tile.className = `item-tile ${picked ? "picked" : ""}`;
    tile.innerHTML = `
      <div class="item-top">
        <span class="item-name">${item.icon} ${item.name}</span>
        <span class="item-hp">+${item.hp}</span>
      </div>
      <div class="item-meta">${item.type} · ${item.target} · ${item.scenario}</div>
    `;
    tile.onclick = () => {
      if (picked) {
        state.selectedIds.delete(item.id);
      } else if (state.selectedIds.size < 10) {
        state.selectedIds.add(item.id);
      }
      renderPack();
    };
    grid.appendChild(tile);
  });

  const count = state.selectedIds.size;
  document.getElementById("pack-counter").textContent = t("packCounter", count);
  document.getElementById("btn-start-sim").disabled = count !== 10;

  const hints = [];
  if (count !== 10) hints.push(t("hintCount", count));
  const fam = getFamily();
  if (fam?.hasSenior) hints.push(t("hintSenior"));
  if (fam?.hasStudent) hints.push(t("hintStudent"));

  const hintBox = document.getElementById("pack-hints");
  if (hints.length > 0) {
    hintBox.className = "alert-box alert-warn";
    hintBox.innerHTML = hints.map((h) => `<div>• ${h}</div>`).join("");
  } else {
    hintBox.className = "alert-box alert-warn hidden";
    hintBox.innerHTML = "";
  }
}

function autoSuggestBag() {
  state.selectedIds.clear();
  const fam = getFamily();
  const dis = getDisaster();
  const pool = [...state.data.items];

  const pickBy = (pred) => {
    for (const it of pool) {
      if (!state.selectedIds.has(it.id) && state.selectedIds.size < 10 && pred(it)) {
        state.selectedIds.add(it.id);
        return true;
      }
    }
    return false;
  };

  pickBy((it) => it.name === "礦泉水");
  pickBy((it) => it.name === "高熱量營養口糧");
  pickBy((it) => it.name === "手電筒" || it.type === "裝備");
  pickBy((it) => it.type === "醫療" || it.type === "防護");
  if (dis) pickBy((it) => it.scenario === dis.scenario);
  if (fam?.hasSenior) {
    pickBy((it) => it.target === "長者" && it.name.includes("處方藥"));
    pickBy((it) => it.target === "長者");
  }
  if (fam?.hasStudent) {
    pickBy((it) => it.target === "學生");
  }

  pool
    .slice()
    .sort((a, b) => b.hp - a.hp)
    .forEach((it) => {
      if (state.selectedIds.size < 10) state.selectedIds.add(it.id);
    });

  renderPack();
}

function buildFiveDayEvents() {
  const dis = getDisaster();
  const day1 = {
    id: `day1_${dis.id}`,
    scenario: dis.scenario,
    sceneType: dis.sceneType,
    zh: {
      title: dis.zh.title,
      desc: dis.zh.desc,
      c1: "運用避難包對應物資妥善應對",
      c2: "暫時不啟用物資，先觀察局勢"
    },
    en: {
      title: dis.en.title,
      desc: dis.en.desc,
      c1: "Use matching packed supplies to respond",
      c2: "Hold supplies and observe first"
    },
    matchFn: (item) => item.scenario === dis.scenario || item.type === "裝備" || item.type === "防護"
  };

  const candidates = EXTRA_EVENTS.filter((e) => e.id !== "ev_rescue_check").slice().sort(() => Math.random() - 0.5);
  const day2to4 = candidates.slice(0, 3);
  const day5 = EXTRA_EVENTS.find((e) => e.id === "ev_rescue_check");

  return [day1, ...day2to4, day5];
}

function startSimulation() {
  state.hp = 10;
  state.day = 1;
  state.events = buildFiveDayEvents();
  state.logs = [];
  state.rescueEarly = false;
  state.step = "sim";
  updateTopbar();
  renderSim();
}

function renderSim() {
  document.getElementById("sidebar-bag-title").textContent = t("sidebarBagTitle");
  document.getElementById("sidebar-log-title").textContent = t("sidebarLogTitle");
  document.getElementById("day-badge").textContent = t("dayBadge", state.day);

  const ev = state.events[state.day - 1];
  state.currentEvent = ev;

  document.getElementById("scene-art-box").innerHTML = renderSceneArt(ev.sceneType);
  document.getElementById("event-title").textContent = ev[state.lang].title;
  document.getElementById("event-desc").textContent = ev[state.lang].desc;

  const bagTags = document.getElementById("current-bag-tags");
  bagTags.innerHTML = getSelectedItems()
    .map((it) => `<span class="tag">${it.icon} ${it.name}</span>`)
    .join("");

  const logList = document.getElementById("event-log");
  logList.innerHTML = state.logs
    .map((entry) => `<li class="log-entry">${entry}</li>`)
    .join("");

  const choicesBox = document.getElementById("choices-container");
  choicesBox.innerHTML = "";

  const matchedItems = getSelectedItems().filter((it) => ev.matchFn(it));

  const btn1 = document.createElement("button");
  btn1.type = "button";
  btn1.className = "choice-btn";
  const matchNames = matchedItems.map((m) => m.name).join("、");
  btn1.innerHTML = `<strong>${ev[state.lang].c1}</strong><div class="option-desc">${
    state.lang === "zh"
      ? matchedItems.length > 0
        ? `可用物資：${matchNames}`
        : "目前背包無直接對應物資，將以徒手方式應對（風險較高）"
      : matchedItems.length > 0
      ? `Matching items: ${matchNames}`
      : "No direct matching item in bag (higher risk)"
  }</div>`;
  btn1.onclick = () => resolveChoice(true, matchedItems);

  const btn2 = document.createElement("button");
  btn2.type = "button";
  btn2.className = "choice-btn";
  btn2.innerHTML = `<strong>${ev[state.lang].c2}</strong><div class="option-desc">${
    state.lang === "zh" ? "保留物資以備後續，但可能承受較大環境消耗" : "Save supplies for later, at the cost of higher exposure"
  }</div>`;
  btn2.onclick = () => resolveChoice(false, matchedItems);

  choicesBox.appendChild(btn1);
  choicesBox.appendChild(btn2);
}

function resolveChoice(usedGear, matchedItems) {
  let delta = 0;
  let note = "";

  if (usedGear && matchedItems.length > 0) {
    delta = -1;
    note = state.lang === "zh"
      ? `Day ${state.day}：運用「${matchedItems[0].name}」妥善應對（HP ${delta}）`
      : `Day ${state.day}: Handled with "${matchedItems[0].name}" (HP ${delta})`;
  } else if (usedGear && matchedItems.length === 0) {
    delta = -3;
    note = state.lang === "zh"
      ? `Day ${state.day}：缺少對應物資仍嘗試強行處理（HP ${delta}）`
      : `Day ${state.day}: Attempted action without matching item (HP ${delta})`;
  } else {
    delta = -2;
    note = state.lang === "zh"
      ? `Day ${state.day}：選擇保守保留物資並承受環境壓力（HP ${delta}）`
      : `Day ${state.day}: Conservatively held supplies under pressure (HP ${delta})`;
  }

  state.hp = Math.max(0, state.hp + delta);
  state.logs.unshift(note);
  document.getElementById("hp-display").textContent = t("hpLabel", state.hp);

  const fb = document.getElementById("sim-feedback");
  fb.classList.remove("hidden");
  fb.textContent = note;

  if (state.hp <= 0 || state.day >= 5) {
    setTimeout(() => showResult(), 350);
  } else {
    state.day += 1;
    setTimeout(() => {
      fb.classList.add("hidden");
      renderSim();
    }, 350);
  }
}

function pickEndingKey() {
  if (state.hp <= 0) return "death";
  const fam = getFamily();
  const bag = getSelectedItems();
  if (fam?.hasSenior) {
    const hasSeniorItem = bag.some((i) => i.target === "長者" || i.type === "醫療");
    if (hasSeniorItem) return "senior";
  }
  if (fam?.hasStudent) {
    const hasStudentItem = bag.some((i) => i.target === "學生" || i.type === "安撫");
    if (hasStudentItem) return "student";
  }
  return state.hp >= 5 ? "adult_1" : "adult_2";
}

function showResult() {
  state.step = "result";
  updateTopbar();

  const key = pickEndingKey();
  const endInfo = I18N[state.lang].endings[key];
  const imgMap = state.data.endingImages || {};
  const imgUrl = imgMap[key] || "/static/images/endings/adult_ending_1.jpg";

  document.getElementById("ending-image").src = imgUrl;
  document.getElementById("ending-badge").textContent = endInfo.badge;
  document.getElementById("ending-title").textContent = endInfo.title;
  document.getElementById("ending-summary").textContent = endInfo.summary;
  document.getElementById("ending-stats").textContent =
    state.lang === "zh"
      ? `最終生命值：${state.hp} / 10 ｜ 完成天數：Day ${state.day} / 5`
      : `Final HP: ${state.hp} / 10 | Days Survived: Day ${state.day} / 5`;

  document.getElementById("debrief-heading").textContent = t("debriefHeading");
  const bag = getSelectedItems();
  const fam = getFamily();
  const gaps = [];

  const hasWaterFood = bag.some((i) => i.type === "飲食");
  const hasLightOrProtect = bag.some((i) => i.type === "裝備" || i.type === "防護");
  if (!hasWaterFood) {
    gaps.push(state.lang === "zh"
      ? "缺乏「飲食」類物資：緊急避難首重飲水與高熱量補給。"
      : "Missing Food & Water items: hydration and calorie support are foundational.");
  }
  if (!hasLightOrProtect) {
    gaps.push(state.lang === "zh"
      ? "缺乏「裝備」或「防護」類物資：停電與餘震時容易增加受傷風險。"
      : "Missing Equipment or Protection items: increases risk during blackouts and aftershocks.");
  }
  if (fam?.hasSenior && !bag.some((i) => i.target === "長者")) {
    gaps.push(state.lang === "zh"
      ? "未納入「長者」專屬物資：建議補齊處方藥、假牙清潔錠或成人紙尿褲。"
      : "No Senior-specific items packed: consider prescription meds, denture tablets, or adult diapers.");
  }
  if (fam?.hasStudent && !bag.some((i) => i.target === "學生")) {
    gaps.push(state.lang === "zh"
      ? "未納入「學生」專屬物資：安撫桌遊或撲克牌有助於舒緩緊繃情緒。"
      : "No Student-specific items packed: comforting board games or playing cards help ease stress.");
  }
  if (gaps.length === 0) {
    gaps.push(state.lang === "zh"
      ? "物資結構完整：兼顧基本生存、情境應對與家庭成員需求。"
      : "Well-balanced pack covering survival basics, scenarios, and household needs.");
  }

  document.getElementById("debrief-list").innerHTML = gaps
    .map((g) => `<div class="alert-box alert-warn">• ${g}</div>`)
    .join("");

  document.getElementById("btn-replay-same").textContent = t("replaySame");
  document.getElementById("btn-restart-all").textContent = t("restartAll");
}

async function init() {
  const res = await fetch("/api/game-data");
  state.data = await res.json();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.onclick = () => {
      state.lang = btn.dataset.lang;
      updateTopbar();
      if (state.step === "setup") renderSetup();
      else if (state.step === "pack") renderPack();
      else if (state.step === "sim") renderSim();
      else if (state.step === "result") showResult();
    };
  });

  document.getElementById("btn-to-pack").onclick = () => {
    state.step = "pack";
    updateTopbar();
    renderPack();
  };

  document.getElementById("btn-back-setup").onclick = () => {
    state.step = "setup";
    updateTopbar();
    renderSetup();
  };

  document.getElementById("item-search").oninput = () => renderPack();
  document.getElementById("filter-type").onchange = () => renderPack();
  document.getElementById("filter-target").onchange = () => renderPack();
  document.getElementById("btn-auto-suggest").onclick = () => autoSuggestBag();
  document.getElementById("btn-clear-bag").onclick = () => {
    state.selectedIds.clear();
    renderPack();
  };

  document.getElementById("btn-start-sim").onclick = () => startSimulation();
  document.getElementById("btn-replay-same").onclick = () => startSimulation();
  document.getElementById("btn-restart-all").onclick = () => {
    state.familyId = null;
    state.disasterId = null;
    state.selectedIds.clear();
    state.hp = 10;
    state.step = "setup";
    updateTopbar();
    renderSetup();
  };

  updateTopbar();
  renderSetup();
}

init();
