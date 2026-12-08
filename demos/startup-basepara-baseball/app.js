const players = {
  lin: {
    name: "林奕辰",
    initial: "林",
    meta: "右投 · 18 歲 · 本季第 7 次檢測",
    role: "投手 · U18",
    metrics: [
      { label: "球速中位數", value: "137.4", unit: "km/h", delta: "+2.1 vs 基準", bar: 84 },
      { label: "四縫線轉速", value: "2,286", unit: "rpm", delta: "+96 vs 基準", bar: 76 },
      { label: "出手點一致性", value: "84", unit: "/ 100", delta: "+4.8 本週期", bar: 84 },
      { label: "肩髖分離峰值", value: "42", unit: "°", delta: "時間偏早", bar: 68 }
    ]
  },
  chen: {
    name: "陳品叡",
    initial: "陳",
    meta: "左投 · 20 歲 · 本季第 11 次檢測",
    role: "投手 · 大專",
    metrics: [
      { label: "球速中位數", value: "142.1", unit: "km/h", delta: "+0.8 vs 基準", bar: 89 },
      { label: "滑球轉速", value: "2,411", unit: "rpm", delta: "+54 vs 基準", bar: 81 },
      { label: "出手點一致性", value: "79", unit: "/ 100", delta: "-1.2 本週期", bar: 79 },
      { label: "跨步方向偏差", value: "6.2", unit: "cm", delta: "需教練確認", bar: 61 }
    ]
  },
  wu: {
    name: "吳承翰",
    initial: "吳",
    meta: "右打 · 17 歲 · 本季第 5 次檢測",
    role: "內野手 · U18",
    metrics: [
      { label: "打擊初速中位數", value: "146.8", unit: "km/h", delta: "+3.4 vs 基準", bar: 86 },
      { label: "擊球仰角穩定性", value: "81", unit: "/ 100", delta: "+5.1 本週期", bar: 81 },
      { label: "髖部啟動時間", value: "0.18", unit: "sec", delta: "回到穩定區", bar: 78 },
      { label: "甜蜜點命中率", value: "63", unit: "%", delta: "+7% 本週期", bar: 63 }
    ]
  }
};

const phases = {
  load: {
    status: "蓄力 · 影像可用",
    title: "重心穩定，抬腿高度落在個人常態區間。",
    copy: "本次蓄力階段與近四次穩定球相近。教練仍需確認是否符合本次球種、強度與課表目標。",
    confidence: 94
  },
  strike: {
    status: "前腳落地 · 待教練確認",
    title: "髖部先行，但軀幹打開時間偏早。",
    copy: "與個人近四次穩定球相比，肩髖分離峰值提前 0.04 秒。這是一個教練觀察線索，不代表單一原因或傷害風險。",
    confidence: 91
  },
  release: {
    status: "出手 · 2 球需排除",
    title: "出手高度穩定，橫向位置有兩球偏離。",
    copy: "18 球中有 2 球受到手套遮擋，系統標記為低品質樣本；教練可選擇排除後再計算一致性。",
    confidence: 82
  },
  finish: {
    status: "收尾 · 待補側面機位",
    title: "軀幹前傾角度可見，但後腳回收不完整。",
    copy: "側面機位最後 6 幀被人員遮擋，不應根據這段資料做明確結論；建議下一組重新拍攝。",
    confidence: 68
  }
};

const metricList = document.querySelector("#metricList");
const playerSelect = document.querySelector("#playerSelect");
const playerName = document.querySelector("#playerName");
const playerInitial = document.querySelector("#playerInitial");
const playerMeta = document.querySelector("#playerMeta");
const phaseStatus = document.querySelector("#phaseStatus");
const phaseTitle = document.querySelector("#phaseTitle");
const phaseCopy = document.querySelector("#phaseCopy");
const phaseFigure = document.querySelector("#phaseFigure");
const confidenceBar = document.querySelector("#confidenceBar");
const confidenceValue = document.querySelector("#confidenceValue");
const planCount = document.querySelector("#planCount");
const approvePlan = document.querySelector("#approvePlan");
const approvalState = document.querySelector("#approvalState");
const activityTimeline = document.querySelector("#activityTimeline");
const toast = document.querySelector("#toast");

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function renderMetrics(playerKey) {
  const player = players[playerKey];
  playerName.textContent = player.name;
  playerInitial.textContent = player.initial;
  playerMeta.textContent = player.meta;
  document.querySelector(".player-identity small").textContent = player.role;
  metricList.innerHTML = player.metrics.map((metric) => `
    <div class="metric-item">
      <div><span>${metric.label}</span><strong>${metric.value}</strong> <small>${metric.unit}</small></div>
      <div class="metric-delta">${metric.delta}</div>
      <div class="metric-track"><i style="--value:${metric.bar}%"></i></div>
    </div>
  `).join("");
}

playerSelect.addEventListener("change", (event) => {
  renderMetrics(event.target.value);
  showToast(`已切換至 ${players[event.target.value].name} 的個人基準與最新檢測。`);
});

document.querySelectorAll(".phase-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".phase-tab").forEach((tab) => tab.classList.remove("is-active"));
    button.classList.add("is-active");
    const phaseKey = button.dataset.phase;
    const phase = phases[phaseKey];
    phaseStatus.textContent = phase.status;
    phaseTitle.textContent = phase.title;
    phaseCopy.textContent = phase.copy;
    confidenceBar.style.width = `${phase.confidence}%`;
    confidenceValue.textContent = `${phase.confidence}%`;
    phaseFigure.dataset.pose = phaseKey;
  });
});

document.querySelector("#saveObservation").addEventListener("click", () => {
  const note = document.querySelector("#coachNote").value.trim();
  if (!note) {
    showToast("請先填寫教練觀察，再儲存判讀。");
    return;
  }
  activityTimeline.insertAdjacentHTML("afterbegin", `
    <div><time>現在</time><span><strong>教練判讀已儲存</strong><small>${note}</small></span></div>
  `);
  showToast("教練判讀已寫入球員履歷；系統線索不會自動變成訓練處方。");
});

function updatePlanCount() {
  const selected = document.querySelectorAll(".drill-card.is-selected").length;
  planCount.textContent = `已選 ${selected} / 3`;
  approvePlan.disabled = selected === 0;
}

document.querySelectorAll(".add-drill").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".drill-card");
    const selected = card.classList.toggle("is-selected");
    button.textContent = selected ? "已加入" : "加入課表";
    updatePlanCount();
    showToast(`${card.dataset.drill}${selected ? "已加入" : "已移出"}本期課表。`);
  });
});

approvePlan.addEventListener("click", () => {
  approvalState.classList.add("is-approved");
  approvalState.querySelector("strong").textContent = "教練已核准 · 等待球員確認";
  approvePlan.disabled = true;
  approvePlan.innerHTML = "已建立 14 日球員任務 <span>✓</span>";
  activityTimeline.insertAdjacentHTML("afterbegin", `
    <div><time>現在</time><span><strong>14 日課表已由教練核准</strong><small>${document.querySelectorAll(".drill-card.is-selected").length} 項練習 · 下週三複測</small></span></div>
  `);
  showToast("課表已由教練核准並建立球員任務；疼痛或不適時應停止並尋求專業評估。");
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

const sections = [...document.querySelectorAll("#session, #plan, #progress")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver((entries) => {
  const visible = entries.find((entry) => entry.isIntersecting);
  if (!visible) return;
  navLinks.forEach((link) => link.classList.toggle("is-active", link.dataset.scroll === `#${visible.target.id}`));
}, { rootMargin: "-30% 0px -55%" });
sections.forEach((section) => observer.observe(section));

renderMetrics("lin");
updatePlanCount();
