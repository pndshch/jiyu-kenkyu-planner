"use strict";

const STORAGE_KEY = "pinda.jiyuKenkyuPlanner.v1";

const presets = {
  plants: {
    label: "植物の育ち方",
    questions: [
      "水の量を変えると、芽の伸び方はどう変わる？",
      "日なたと日かげで、葉の色や高さはどう違う？",
      "土の種類を変えると、根の伸び方は変わる？"
    ],
    hypothesis: "日光と水がちょうどよい方が、葉の色がこくなり、高さも伸びると思う。",
    changeVar: "水の量、置く場所、土の種類のうち1つだけを変える。",
    measure: "高さ、葉の数、葉の色、写真を毎日同じ時間に記録する。",
    keepSame: "同じ種類の種、同じ大きさの鉢、同じ記録時間にそろえる。",
    materials: ["同じ種類の種", "小さな鉢2つ", "土", "ものさし", "記録用紙", "カメラ"],
    safety: ["水をこぼしたらすぐふく", "食べられない種を口に入れない", "土をさわった後に手を洗う"],
    steps: ["テーマと比べ方を決める", "鉢を2つ用意して条件をそろえる", "1つだけ条件を変えて育て始める", "毎日同じ時間に測る", "写真と数字を見比べる", "一番大きな変化をまとめる", "発表用にグラフを作る"]
  },
  ice: {
    label: "氷のとけ方",
    questions: [
      "置く場所を変えると、氷がとける時間はどう変わる？",
      "布や紙で包むと、氷はどれくらい長持ちする？",
      "塩をかけると、氷の表面はどう変わる？"
    ],
    hypothesis: "あたたかい場所や塩を使う条件では、氷が早くとけると思う。",
    changeVar: "置く場所、包むもの、塩の有無のうち1つだけを変える。",
    measure: "とけきるまでの分数、水の量、表面の変化を記録する。",
    keepSame: "同じ大きさの氷、同じ皿、同じ開始時刻にそろえる。",
    materials: ["同じ大きさの氷", "皿2枚", "タイマー", "布や紙", "温度計", "記録用紙"],
    safety: ["ぬれた床で走らない", "冷たすぎる氷を長く持たない", "実験後は水をすてて片づける"],
    steps: ["比べたい条件を1つ選ぶ", "同じ大きさの氷を用意する", "同時に実験を始める", "5分ごとに様子を記録する", "とけた時間を比べる", "理由を考える", "写真と表でまとめる"]
  },
  paper: {
    label: "紙ひこうき",
    questions: [
      "翼の幅を変えると、飛ぶ距離はどう変わる？",
      "紙の重さを変えると、飛び方はどう変わる？",
      "先を少し重くすると、まっすぐ飛ぶ？"
    ],
    hypothesis: "翼が広すぎるとゆっくり落ち、細すぎるとすぐ落ちるので、中くらいが遠くへ飛ぶと思う。",
    changeVar: "翼の幅、紙の種類、おもりの有無のうち1つだけを変える。",
    measure: "飛んだ距離、曲がり方、着地のしかたを3回ずつ記録する。",
    keepSame: "投げる場所、投げる人、投げる強さ、スタート線をそろえる。",
    materials: ["A4用紙", "メジャー", "マスキングテープ", "クリップ", "記録用紙", "鉛筆"],
    safety: ["人の顔に向けて投げない", "走路に物を置かない", "階段や道路では実験しない"],
    steps: ["比べる折り方を決める", "同じ紙で2種類作る", "スタート線を貼る", "同じ人が3回ずつ投げる", "距離と曲がり方を記録する", "平均を計算する", "なぜ違ったか説明する"]
  },
  shadow: {
    label: "かげの動き",
    questions: [
      "時間が変わると、かげの長さと向きはどう変わる？",
      "棒の高さを変えると、かげの長さはどう変わる？",
      "朝と昼と夕方で、かげはどんな地図を描く？"
    ],
    hypothesis: "太陽が高い昼はかげが短く、朝と夕方は長くなると思う。",
    changeVar: "時間、棒の高さ、置く場所のうち1つだけを変える。",
    measure: "かげの長さ、向き、時刻、天気を記録する。",
    keepSame: "同じ棒、同じ場所、同じ測り方にそろえる。",
    materials: ["まっすぐな棒", "紙", "方位磁針", "ものさし", "時計", "記録用紙"],
    safety: ["道路や駐車場で測らない", "強い日差しでは帽子と水分を使う", "長時間太陽を直接見ない"],
    steps: ["安全な場所を決める", "棒を立てて紙に印をつける", "時刻ごとにかげをなぞる", "長さと向きを測る", "天気も記録する", "線の変化を見比べる", "太陽の動きとつなげてまとめる"]
  },
  bubble: {
    label: "シャボン玉",
    questions: [
      "液の濃さを変えると、割れにくさはどう変わる？",
      "輪の形を変えると、シャボン玉の形は変わる？",
      "湿度が高い日と低い日で、長持ち時間は違う？"
    ],
    hypothesis: "液が少し濃い方が膜が強くなり、シャボン玉が長持ちすると思う。",
    changeVar: "液の濃さ、輪の形、天気のうち1つだけを変える。",
    measure: "割れるまでの秒数、大きさ、作れた数を記録する。",
    keepSame: "同じ吹き方、同じ場所、同じ道具にそろえる。",
    materials: ["シャボン液", "水", "計量スプーン", "輪の道具", "タイマー", "記録用紙"],
    safety: ["液を飲まない", "目に入ったら水で洗う", "床がぬれたらすぐふく"],
    steps: ["比べる液を2種類作る", "同じ輪の道具を用意する", "同じ吹き方で試す", "秒数と数を記録する", "何回かくり返す", "平均を比べる", "膜の強さを自分の言葉で説明する"]
  },
  magnet: {
    label: "じしゃく",
    questions: [
      "間にはさむものを変えると、じしゃくの力はどう変わる？",
      "距離を変えると、クリップはいくつ持ち上がる？",
      "水の中でも、じしゃくの力は届く？"
    ],
    hypothesis: "紙や布では力が届きやすく、厚いものや金属では届き方が変わると思う。",
    changeVar: "距離、間にはさむもの、じしゃくの数のうち1つだけを変える。",
    measure: "持ち上がったクリップの数、くっつく距離を記録する。",
    keepSame: "同じじしゃく、同じクリップ、同じ測り方にそろえる。",
    materials: ["じしゃく", "クリップ", "紙", "布", "ものさし", "記録用紙"],
    safety: ["電子機器やカードに近づけない", "小さなじしゃくを口に入れない", "強いじしゃくで指をはさまない"],
    steps: ["比べるものを決める", "同じ数のクリップを用意する", "距離を少しずつ変える", "くっついた数を記録する", "3回くり返す", "平均を出す", "見えない力の届き方を図にする"]
  },
  custom: {
    label: "自分のテーマ",
    questions: [
      "何を1つだけ変えると、結果はどう変わる？",
      "どの条件だと一番よい結果になる？",
      "毎日同じ方法で測ると、どんな変化が見える？"
    ],
    hypothesis: "条件を1つ変えると、結果にもはっきりした違いが出ると思う。",
    changeVar: "1つだけ変える条件を書く。",
    measure: "数字、時間、長さ、数、写真など、比べられる記録を書く。",
    keepSame: "変える条件以外をそろえる。",
    materials: ["記録用紙", "鉛筆", "タイマー", "ものさし", "写真を撮る道具"],
    safety: ["火や薬品は大人と相談する", "食べ物を使う時は衛生に気をつける", "危ない場所では実験しない"],
    steps: ["テーマを短く書く", "変えるものを1つ決める", "測るものを決める", "同じ条件をそろえる", "何回かくり返して記録する", "結果を表にする", "わかったことと次に調べたいことを書く"]
  }
};

const safetyIds = {
  adult: "大人に見せてから始める",
  cleanup: "片づけ場所を決める",
  photo: "写真を同じ向きで撮る"
};

const today = new Date();
const todayText = toDateInput(today);

let state = loadState();

function defaultState() {
  const preset = presets.plants;
  return {
    childName: "",
    grade: "3",
    themeKey: "plants",
    customTheme: "",
    startDate: todayText,
    days: 7,
    minutes: 25,
    question: preset.questions[0],
    hypothesis: preset.hypothesis,
    changeVar: preset.changeVar,
    measure: preset.measure,
    keepSame: preset.keepSame,
    materials: preset.materials.map(makeMaterial),
    safetyChecks: {
      adult: false,
      cleanup: false,
      photo: false
    },
    records: [],
    activeTab: "plan"
  };
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!parsed || typeof parsed !== "object") return defaultState();
    return {
      ...defaultState(),
      ...parsed,
      materials: Array.isArray(parsed.materials) ? parsed.materials : defaultState().materials,
      safetyChecks: { ...defaultState().safetyChecks, ...(parsed.safetyChecks || {}) },
      records: Array.isArray(parsed.records) ? parsed.records : []
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function makeMaterial(name) {
  return {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    done: false
  };
}

function $(selector, root = document) {
  return root.querySelector(selector);
}

function $all(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function setText(selector, text) {
  const node = $(selector);
  if (node) node.textContent = text;
}

function toDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(dateText, offset) {
  const base = dateText ? new Date(`${dateText}T00:00:00`) : new Date();
  base.setDate(base.getDate() + offset);
  return base;
}

function formatDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function themeLabel() {
  if (state.themeKey === "custom" && state.customTheme.trim()) return state.customTheme.trim();
  return presets[state.themeKey]?.label || presets.custom.label;
}

function bindInputs() {
  $all("[data-field]").forEach((input) => {
    const key = input.dataset.field;
    if (input.type === "range" || input.type === "number") {
      input.value = state[key];
    } else {
      input.value = state[key] ?? "";
    }

    input.addEventListener("input", () => {
      const value = input.type === "range" || input.type === "number" ? Number(input.value) : input.value;
      state[key] = value;
      if (key === "themeKey") renderThemeControls();
      commit();
    });

    input.addEventListener("change", () => {
      if (key === "themeKey") {
        applyPreset(input.value);
      }
    });
  });

  $("#applyPresetBtn").addEventListener("click", () => applyPreset(state.themeKey));
  $("#resetBtn").addEventListener("click", resetAll);
  $("#addMaterialBtn").addEventListener("click", addMaterialFromInput);
  $("#materialInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addMaterialFromInput();
    }
  });
  $("#copyPlanBtn").addEventListener("click", copyPlan);
  $("#printBtn").addEventListener("click", () => window.print());
  $("#recordForm").addEventListener("submit", addRecord);

  $all(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeTab = tab.dataset.tab;
      commit();
    });
  });
}

function applyPreset(key) {
  const preset = presets[key] || presets.custom;
  state.themeKey = key;
  state.question = preset.questions[0];
  state.hypothesis = preset.hypothesis;
  state.changeVar = preset.changeVar;
  state.measure = preset.measure;
  state.keepSame = preset.keepSame;
  state.materials = preset.materials.map(makeMaterial);
  state.safetyChecks = { adult: false, cleanup: false, photo: false };
  commit("テーマを反映しました");
}

function resetAll() {
  if (!window.confirm("入力した計画と記録をリセットしますか？")) return;
  state = defaultState();
  commit("リセットしました");
}

function commit(message) {
  saveState();
  render();
  if (message) showToast(message);
}

function render() {
  syncInputValues();
  renderThemeControls();
  renderTabs();
  renderSummary();
  renderQuestionChips();
  renderMaterials();
  renderSafety();
  renderTimeline();
  renderRecords();
  renderPresentation();
}

function syncInputValues() {
  $all("[data-field]").forEach((input) => {
    const value = state[input.dataset.field];
    if (document.activeElement === input) return;
    input.value = value ?? "";
  });
  setText("#daysValue", `${state.days}日`);
  setText("#minutesValue", `${state.minutes}分`);
  $("#recordDate").value = $("#recordDate").value || todayText;
}

function renderThemeControls() {
  $("#customThemeWrap").hidden = state.themeKey !== "custom";
}

function renderTabs() {
  $all(".tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === state.activeTab);
  });
  $all(".tab-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `panel-${state.activeTab}`);
  });
}

function renderSummary() {
  const namePart = state.childName.trim() ? `${state.childName.trim()}の` : "";
  setText("#researchTitle", `${namePart}${themeLabel()}研究`);
  const preset = presets[state.themeKey] || presets.custom;
  const visibleSafetyKeys = [
    ...Object.keys(safetyIds),
    ...preset.safety.map((_, index) => `preset-${index}`)
  ];
  const checkedSafety = visibleSafetyKeys.filter((key) => state.safetyChecks[key]).length;
  const riskPill = $("#riskPill");
  if (checkedSafety >= visibleSafetyKeys.length) {
    riskPill.textContent = "準備OK";
    riskPill.classList.remove("warn");
  } else {
    riskPill.textContent = "安全確認中";
    riskPill.classList.add("warn");
  }
}

function renderQuestionChips() {
  const row = $("#questionChips");
  row.replaceChildren();
  const preset = presets[state.themeKey] || presets.custom;
  preset.questions.forEach((question) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = question;
    button.addEventListener("click", () => {
      state.question = question;
      commit("問いを入れました");
    });
    row.appendChild(button);
  });
}

function renderMaterials() {
  const list = $("#materialList");
  list.replaceChildren();
  state.materials.forEach((item) => {
    const row = document.createElement("label");
    row.className = "check-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;
    checkbox.addEventListener("change", () => {
      item.done = checkbox.checked;
      commit();
    });

    const name = document.createElement("span");
    name.textContent = item.name;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-btn";
    del.setAttribute("aria-label", `${item.name}を削除`);
    del.textContent = "x";
    del.addEventListener("click", (event) => {
      event.preventDefault();
      state.materials = state.materials.filter((material) => material.id !== item.id);
      commit();
    });

    row.append(checkbox, name, del);
    list.appendChild(row);
  });
}

function renderSafety() {
  const list = $("#safetyList");
  list.replaceChildren();
  const preset = presets[state.themeKey] || presets.custom;
  const safetyTexts = [...Object.entries(safetyIds), ...preset.safety.map((text, index) => [`preset-${index}`, text])];

  safetyTexts.forEach(([key, text]) => {
    if (state.safetyChecks[key] === undefined) state.safetyChecks[key] = false;
    const row = document.createElement("label");
    row.className = "check-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(state.safetyChecks[key]);
    checkbox.addEventListener("change", () => {
      state.safetyChecks[key] = checkbox.checked;
      commit();
    });

    const label = document.createElement("span");
    label.textContent = text;
    row.append(checkbox, label, document.createElement("span"));
    list.appendChild(row);
  });
}

function renderTimeline() {
  const list = $("#timelineList");
  list.replaceChildren();
  const preset = presets[state.themeKey] || presets.custom;
  const days = Math.max(3, Number(state.days) || 7);

  for (let index = 0; index < days; index += 1) {
    const li = document.createElement("li");
    const date = document.createElement("time");
    date.textContent = `Day ${index + 1}\n${formatDate(addDays(state.startDate, index))}`;
    const body = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = preset.steps[index] || (index === days - 1 ? "発表の練習をする" : "観察して記録を足す");
    const p = document.createElement("p");
    p.textContent = `${state.minutes}分でできる範囲に区切る。数字・写真・気づいたことを1つ以上残す。`;
    body.append(strong, p);
    li.append(date, body);
    list.appendChild(li);
  }
}

function addMaterialFromInput() {
  const input = $("#materialInput");
  const name = input.value.trim();
  if (!name) return;
  state.materials.push(makeMaterial(name));
  input.value = "";
  commit("材料を追加しました");
}

function addRecord(event) {
  event.preventDefault();
  const date = $("#recordDate").value || todayText;
  const valueRaw = $("#recordValue").value;
  const note = $("#recordNote").value.trim();

  if (!note && !valueRaw) {
    showToast("数字かメモを入れてください");
    return;
  }

  state.records.push({
    id: makeMaterial("record").id,
    date,
    value: valueRaw === "" ? null : Number(valueRaw),
    note
  });
  state.records.sort((a, b) => a.date.localeCompare(b.date));
  $("#recordValue").value = "";
  $("#recordNote").value = "";
  commit("記録を追加しました");
}

function renderRecords() {
  setText("#recordCount", `${state.records.length}件`);
  const list = $("#recordList");
  list.replaceChildren();

  state.records.forEach((record) => {
    const item = document.createElement("article");
    item.className = "record-item";

    const date = document.createElement("strong");
    date.textContent = record.date;

    const body = document.createElement("div");
    if (typeof record.value === "number" && !Number.isNaN(record.value)) {
      const value = document.createElement("span");
      value.className = "record-value";
      value.textContent = `数字: ${record.value}`;
      body.appendChild(value);
    }
    const note = document.createElement("p");
    note.textContent = record.note || "メモなし";
    body.appendChild(note);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-btn";
    del.setAttribute("aria-label", "記録を削除");
    del.textContent = "x";
    del.addEventListener("click", () => {
      state.records = state.records.filter((itemRecord) => itemRecord.id !== record.id);
      commit();
    });

    item.append(date, body, del);
    list.appendChild(item);
  });

  renderChart();
}

function renderChart() {
  const chart = $("#recordChart");
  chart.replaceChildren();
  const numericRecords = state.records.filter((record) => typeof record.value === "number" && !Number.isNaN(record.value));
  if (!numericRecords.length) {
    const empty = document.createElement("div");
    empty.className = "chart-empty";
    empty.textContent = "数字の記録を入れるとグラフになります";
    chart.appendChild(empty);
    return;
  }

  const max = Math.max(...numericRecords.map((record) => record.value), 1);
  numericRecords.slice(-12).forEach((record) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${Math.max(12, (record.value / max) * 150)}px`;
    bar.title = `${record.date}: ${record.value}`;
    const label = document.createElement("span");
    label.textContent = record.value;
    bar.appendChild(label);
    chart.appendChild(bar);
  });
}

function renderPresentation() {
  const slides = [
    ["研究のきっかけ", `なぜ「${state.question || themeLabel()}」を調べたいと思ったかを話す。`],
    ["予想", state.hypothesis || "実験前にどうなると思ったかを書く。"],
    ["実験の方法", `変えるものは「${state.changeVar}」。測るものは「${state.measure}」。`],
    ["結果", state.records.length ? `${state.records.length}件の記録から、数字や写真の変化を見せる。` : "記録表と写真を入れて、変化を見せる。"],
    ["わかったこと", "予想と同じだったこと、違ったこと、次に調べたいことを1つずつ話す。"]
  ];

  const slideList = $("#slideList");
  slideList.replaceChildren();
  slides.forEach(([title, text]) => {
    const item = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = title;
    const p = document.createElement("p");
    p.textContent = text;
    item.append(strong, p);
    slideList.appendChild(item);
  });

  const script = $("#scriptBox");
  script.replaceChildren();
  [
    `ぼく/わたしは、${themeLabel()}について調べました。問いは「${state.question || "まだ決めていません"}」です。`,
    `最初の予想は「${state.hypothesis || "まだ書いていません"}」でした。`,
    `実験では、変えるものを1つにして、${state.measure || "数字や写真"}を記録しました。`,
    state.records.length ? `記録は${state.records.length}件集まりました。結果を見て、予想と同じところ、違うところを比べました。` : "これから毎日同じ方法で記録し、結果を表にします。",
    "最後に、わかったことと、次に調べたいことを発表します。"
  ].forEach((text) => {
    const line = document.createElement("div");
    line.className = "script-line";
    const p = document.createElement("p");
    p.textContent = text;
    line.appendChild(p);
    script.appendChild(line);
  });
}

async function copyPlan() {
  const planText = buildPlanText();
  try {
    await navigator.clipboard.writeText(planText);
    showToast("計画をコピーしました");
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = planText;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
    showToast("計画をコピーしました");
  }
}

function buildPlanText() {
  const materials = state.materials.map((item) => `- ${item.done ? "[x]" : "[ ]"} ${item.name}`).join("\n");
  const records = state.records.map((record) => `- ${record.date}: ${record.value ?? "-"} / ${record.note || "メモなし"}`).join("\n") || "- まだ記録なし";
  return [
    `自由研究プランナーJr.`,
    `タイトル: ${$("#researchTitle").textContent}`,
    `問い: ${state.question}`,
    `予想: ${state.hypothesis}`,
    `変えるもの: ${state.changeVar}`,
    `測るもの: ${state.measure}`,
    `そろえるもの: ${state.keepSame}`,
    "",
    "材料:",
    materials,
    "",
    "記録:",
    records
  ].join("\n");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

bindInputs();
render();
