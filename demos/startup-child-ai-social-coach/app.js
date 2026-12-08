const scenarios = [
  {
    id: "join-game",
    domain: "校園",
    title: "想加入同學遊戲",
    short: "下課時同學已經開始玩，孩子站在旁邊不知道怎麼開口。",
    context: "下課走廊很熱鬧，兩位同學正在玩卡牌。孩子想加入，但擔心被拒絕。",
    peer: "我們已經開始了，你等一下啦。",
    coach: "先說出想加入，再提出一個不打斷的選項。",
    options: [
      "我想加入，這一輪結束後可以輪到我嗎？",
      "我可以先看你們玩，下一局如果缺人再叫我。",
      "我有點想玩，但我不想打斷你們。"
    ],
    tags: ["輪流", "加入", "等待"],
    supports: ["先排練一句加入語", "安排同儕邀請角色", "用可視化輪替卡"]
  },
  {
    id: "group-task",
    domain: "校園",
    title: "分組時意見被忽略",
    short: "孩子提出想法後沒有人接話，開始生氣或沉默。",
    context: "小組要決定海報主題，孩子提了想法，但其他人繼續討論別的方向。",
    peer: "可是我們覺得用這個比較快。",
    coach: "先確認對方需求，再把自己的想法縮成一句可以討論的理由。",
    options: [
      "我知道你們想快一點，我的想法可以當備案嗎？",
      "我希望你們聽我說十秒，再一起決定。",
      "如果大家選別的，我可以負責其中一小段。"
    ],
    tags: ["分組", "表達", "協商"],
    supports: ["給發言順序卡", "安排小組角色", "練習十秒理由"]
  },
  {
    id: "teasing",
    domain: "校園",
    title: "被開玩笑不舒服",
    short: "孩子不確定對方是玩笑還是嘲笑，表情變僵或突然大聲。",
    context: "同學笑著模仿孩子說話，旁邊有人跟著笑。孩子覺得不舒服。",
    peer: "只是開玩笑，你幹嘛那麼認真？",
    coach: "描述感受與界線，不急著指責對方。",
    options: [
      "你這樣模仿我，我覺得不舒服，請停下來。",
      "如果是玩笑，我沒有覺得好笑，我想換個話題。",
      "我先離開一下，等一下再回來說。"
    ],
    tags: ["界線", "玩笑", "修復"],
    supports: ["教室界線句海報", "老師短暫靠近", "同儕停止暗號"]
  },
  {
    id: "family-transition",
    domain: "家庭",
    title: "從螢幕切換到作業",
    short: "家長提醒關掉螢幕，孩子覺得被打斷而抗拒。",
    context: "晚餐後要開始作業，孩子正在看影片。家長提醒後，孩子音量變大。",
    peer: "你每次都拖，現在就關掉。",
    coach: "把需要的緩衝時間說清楚，並承諾下一步。",
    options: [
      "我需要兩分鐘收尾，計時器響了我就關。",
      "我現在有點煩，但我會先把作業拿出來。",
      "可以先提醒我下一件事，不要直接拿走嗎？"
    ],
    tags: ["轉換", "家庭", "緩衝"],
    supports: ["兩分鐘轉換鐘", "先預告再提醒", "完成後回饋具體努力"]
  }
];

const profileTips = {
  quiet: "慢熱型孩子可先使用短句與選擇題，降低開口壓力。",
  direct: "直接型孩子可練習先說需求，再補上一句對對方的理解。",
  sensitive: "敏感型孩子可先辨識身體線索，再使用界線句或暫停句。"
};

const emotionCues = [
  { id: "face", label: "表情變僵", feelings: ["緊張", "困惑"] },
  { id: "voice", label: "音量升高", feelings: ["著急", "生氣"] },
  { id: "leave", label: "想離開現場", feelings: ["壓力大", "需要休息"] },
  { id: "silent", label: "突然沉默", feelings: ["失望", "不知道怎麼說"] },
  { id: "repeat", label: "重複同一句話", feelings: ["焦慮", "想被聽見"] },
  { id: "tears", label: "眼眶泛紅", feelings: ["委屈", "挫折"] }
];

const strategies = {
  classroom: [
    { title: "低刺激提醒", text: "老師靠近桌邊，用小聲提示或桌卡提醒下一句，不在全班面前點名。" },
    { title: "輪流可視化", text: "把等待、加入、換人做成固定圖卡，讓孩子知道何時輪到自己。" },
    { title: "修復對話角", text: "衝突後安排兩分鐘短談，只討論下一次可以怎麼說，不追究人格標籤。" }
  ],
  family: [
    { title: "先預告再轉換", text: "活動結束前給一次時間預告，讓孩子選擇收尾方式，降低突然中斷。" },
    { title: "家庭共用句", text: "全家使用同一套暫停句，例如「我需要一下」，讓孩子不用臨場想詞。" },
    { title: "睡前回看一件事", text: "每天只回看一個做到的微行為，例如有說出需要或有回來修復。" }
  ],
  peer: [
    { title: "邀請夥伴", text: "安排一位同儕在遊戲或分組前先說明規則，避免孩子只能旁觀猜測。" },
    { title: "停止暗號", text: "同儕學會看見不舒服暗號後停止玩笑，改問「你想繼續還是休息？」" },
    { title: "共同任務", text: "給孩子和同儕一個可完成的小任務，讓互動從聊天壓力轉為合作。" }
  ]
};

let selectedScenarioId = scenarios[0].id;
let selectedProfile = "quiet";
let selectedResponse = scenarios[0].options[0];
let activeCues = new Set(["face", "silent"]);
let activeStrategy = "classroom";
let practiceCount = 8;
let syncCount = 3;

const records = [
  {
    role: "老師",
    place: "分組活動",
    strength: "願意等同學說完再補充自己的想法",
    next: "下一次提供十秒理由句型，讓孩子先寫再說。"
  },
  {
    role: "家長",
    place: "餐桌時間",
    strength: "能在不舒服時說出想休息一下",
    next: "把休息時間設定為三分鐘，回來後只討論下一步。"
  }
];

const trajectory = [
  { title: "加入遊戲", value: 72, delta: "+12%", text: "能用一句話詢問輪替時間", color: "#557568" },
  { title: "表達界線", value: 58, delta: "+8%", text: "開始使用不舒服與請停止句", color: "#b96b55" },
  { title: "等待協商", value: 64, delta: "+10%", text: "可接受一輪等待或備案角色", color: "#4b6f8f" },
  { title: "修復對話", value: 46, delta: "+6%", text: "衝突後願意回到現場完成短談", color: "#c5963a" }
];

const scenarioList = document.querySelector("#scenario-list");
const scenarioDomain = document.querySelector("#scenario-domain");
const practiceContext = document.querySelector("#practice-context");
const peerLine = document.querySelector("#peer-line");
const coachLine = document.querySelector("#coach-line");
const responseBank = document.querySelector("#response-bank");
const childResponse = document.querySelector("#child-response");
const aiNote = document.querySelector("#ai-note");
const cueGrid = document.querySelector("#cue-grid");
const emotionLevel = document.querySelector("#emotion-level");
const emotionLevelLabel = document.querySelector("#emotion-level-label");
const emotionReadout = document.querySelector("#emotion-readout");
const recordList = document.querySelector("#record-list");
const strategyBoard = document.querySelector("#strategy-board");
const summaryOutput = document.querySelector("#summary-output");
const trajectoryGrid = document.querySelector("#trajectory-grid");
const metricPractice = document.querySelector("#metric-practice");
const metricSync = document.querySelector("#metric-sync");

function getSelectedScenario() {
  return scenarios.find((scenario) => scenario.id === selectedScenarioId) || scenarios[0];
}

function renderScenarios() {
  scenarioList.innerHTML = scenarios
    .map((scenario) => {
      const isActive = scenario.id === selectedScenarioId ? " active" : "";
      const tags = scenario.tags.map((tag) => `#${tag}`).join(" ");
      return `
        <button class="scenario-card${isActive}" type="button" data-scenario="${scenario.id}">
          <span>${scenario.domain}</span>
          <strong>${scenario.title}</strong>
          <small>${scenario.short}</small>
          <small>${tags}</small>
        </button>
      `;
    })
    .join("");
}

function renderPractice() {
  const scenario = getSelectedScenario();
  scenarioDomain.textContent = scenario.domain;
  practiceContext.textContent = scenario.context;
  peerLine.textContent = scenario.peer;
  coachLine.textContent = `${scenario.coach} ${profileTips[selectedProfile]}`;

  if (!scenario.options.includes(selectedResponse)) {
    selectedResponse = scenario.options[0];
  }

  responseBank.innerHTML = scenario.options
    .map((option) => {
      const selected = option === selectedResponse ? " selected" : "";
      return `<button class="response-option${selected}" type="button" data-response="${option}">${option}</button>`;
    })
    .join("");

  if (!childResponse.value.trim()) {
    childResponse.value = selectedResponse;
  }
}

function renderCues() {
  cueGrid.innerHTML = emotionCues
    .map((cue) => {
      const active = activeCues.has(cue.id) ? " active" : "";
      return `<button class="cue-button${active}" type="button" data-cue="${cue.id}">${cue.label}</button>`;
    })
    .join("");
}

function renderEmotionReadout() {
  const levelMap = {
    1: "很低",
    2: "偏低",
    3: "中等",
    4: "偏高",
    5: "很高"
  };
  const selected = emotionCues.filter((cue) => activeCues.has(cue.id));
  const feelings = [...new Set(selected.flatMap((cue) => cue.feelings))];
  const scenario = getSelectedScenario();
  emotionLevelLabel.textContent = levelMap[emotionLevel.value];
  emotionReadout.innerHTML = `
    <h3>可能需要留意</h3>
    <p>目前線索較像是「${feelings.join("、") || "需要更多觀察"}」，強度為${levelMap[emotionLevel.value]}。這不是診斷，只是協助大人用更具體的語言理解孩子狀態。</p>
    <p>建議先使用「${scenario.supports[0]}」，再觀察孩子是否能回到互動。</p>
  `;
}

function renderRecords() {
  recordList.innerHTML = records
    .map((record, index) => {
      return `
        <article class="record-item">
          <span>${record.role} · ${record.place}</span>
          <strong>${record.strength}</strong>
          <p>${record.next}</p>
          <span>紀錄 #${index + 1}</span>
        </article>
      `;
    })
    .join("");
}

function renderStrategies() {
  strategyBoard.innerHTML = strategies[activeStrategy]
    .map((strategy) => {
      return `
        <article class="strategy-item">
          <span>${activeStrategy === "classroom" ? "班級支持" : activeStrategy === "family" ? "家庭支持" : "同儕支持"}</span>
          <strong>${strategy.title}</strong>
          <p>${strategy.text}</p>
        </article>
      `;
    })
    .join("");
}

function renderSummary() {
  const scenario = getSelectedScenario();
  const latestRecord = records[records.length - 1];
  const cueLabels = emotionCues.filter((cue) => activeCues.has(cue.id)).map((cue) => cue.label);
  summaryOutput.innerHTML = `
    <h3>今日家校協作摘要</h3>
    <p>目前練習情境是「${scenario.title}」。孩子可先練習：「${selectedResponse}」</p>
    <ul>
      <li>情緒線索：${cueLabels.join("、") || "尚未選擇線索"}，強度 ${emotionLevel.value}/5。</li>
      <li>觀察亮點：${latestRecord.strength}。</li>
      <li>下一步支持：${latestRecord.next}</li>
      <li>溝通提醒：請描述具體行為與可嘗試的句子，避免使用固定標籤評價孩子。</li>
    </ul>
  `;
}

function renderTrajectory() {
  trajectoryGrid.innerHTML = trajectory
    .map((item) => {
      return `
        <article class="trajectory-card" style="--track-color: ${item.color}">
          <span>${item.title}</span>
          <strong>${item.value}%</strong>
          <p>${item.text}</p>
          <meter min="0" max="100" value="${item.value}">${item.value}%</meter>
          <p class="delta">${item.delta} 本週</p>
        </article>
      `;
    })
    .join("");
}

function updateMetrics() {
  metricPractice.textContent = String(practiceCount);
  metricSync.textContent = String(syncCount);
}

function generateCoachAdvice() {
  const scenario = getSelectedScenario();
  const response = childResponse.value.trim() || selectedResponse;
  const cues = emotionCues.filter((cue) => activeCues.has(cue.id)).map((cue) => cue.label);
  const gentleStart = response.length > 28 ? "先把句子拆短，讓對方更容易聽懂。" : "這句已經清楚，可以再加上一點對對方的理解。";
  aiNote.innerHTML = `
    <h3>AI 練習建議</h3>
    <p>${gentleStart}</p>
    <p>可改成：「${selectedResponse}」</p>
    <p>大人提示語：我看到你正在練習${scenario.tags[0]}，如果${cues[0] || "壓力變高"}，可以先停一下再說。</p>
  `;
}

function addPracticeToTrajectory() {
  const scenario = getSelectedScenario();
  practiceCount += 1;
  trajectory.unshift({
    title: scenario.title,
    value: Math.min(96, 52 + practiceCount * 3),
    delta: "+1 次",
    text: `新增練習句：「${selectedResponse}」`,
    color: "#2f5d50"
  });
  if (trajectory.length > 4) {
    trajectory.pop();
  }
  updateMetrics();
  renderTrajectory();
  renderSummary();
}

function addObservation(event) {
  event.preventDefault();
  const role = document.querySelector("#observer-role").value;
  const place = document.querySelector("#observation-place").value;
  const strength = document.querySelector("#observed-strength").value.trim();
  const next = document.querySelector("#support-next").value.trim();
  records.push({
    role,
    place,
    strength: strength || "願意嘗試一個新的表達句",
    next: next || "下一次先降低現場刺激，再練習一句可替代說法。"
  });
  syncCount += 1;
  updateMetrics();
  renderRecords();
  renderSummary();
}

scenarioList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-scenario]");
  if (!button) return;
  selectedScenarioId = button.dataset.scenario;
  selectedResponse = getSelectedScenario().options[0];
  childResponse.value = selectedResponse;
  aiNote.innerHTML = "";
  renderScenarios();
  renderPractice();
  renderEmotionReadout();
  renderSummary();
});

document.querySelector("#shuffle-scenario").addEventListener("click", () => {
  const currentIndex = scenarios.findIndex((scenario) => scenario.id === selectedScenarioId);
  const nextIndex = (currentIndex + 1) % scenarios.length;
  selectedScenarioId = scenarios[nextIndex].id;
  selectedResponse = scenarios[nextIndex].options[0];
  childResponse.value = selectedResponse;
  aiNote.innerHTML = "";
  renderScenarios();
  renderPractice();
  renderEmotionReadout();
  renderSummary();
});

document.querySelectorAll(".profile-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".profile-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedProfile = button.dataset.profile;
    renderPractice();
  });
});

responseBank.addEventListener("click", (event) => {
  const button = event.target.closest("[data-response]");
  if (!button) return;
  selectedResponse = button.dataset.response;
  childResponse.value = selectedResponse;
  renderPractice();
  renderSummary();
});

cueGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cue]");
  if (!button) return;
  const cue = button.dataset.cue;
  if (activeCues.has(cue)) {
    activeCues.delete(cue);
  } else {
    activeCues.add(cue);
  }
  renderCues();
  renderEmotionReadout();
  renderSummary();
});

emotionLevel.addEventListener("input", () => {
  renderEmotionReadout();
  renderSummary();
});

document.querySelectorAll(".strategy-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".strategy-tab").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeStrategy = button.dataset.strategy;
    renderStrategies();
  });
});

document.querySelector("#coach-response").addEventListener("click", generateCoachAdvice);
document.querySelector("#save-practice").addEventListener("click", addPracticeToTrajectory);
document.querySelector("#add-observation").addEventListener("click", addObservation);
document.querySelector("#refresh-summary").addEventListener("click", renderSummary);

renderScenarios();
renderPractice();
renderCues();
renderEmotionReadout();
renderRecords();
renderStrategies();
renderSummary();
renderTrajectory();
updateMetrics();
