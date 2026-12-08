let remainingMinutes = 30;
let alertState = "normal";
let activeRouteIndex = 1;
let tripTitle = "晚上單人返家";

const contacts = [
  { name: "家人", status: "可接聽", role: "第一順位" },
  { name: "好友", status: "已同步行程", role: "陪伴確認" },
  { name: "社區守望", status: "備援", role: "異常備援" },
];

const routeNodes = [
  { name: "住處", detail: "出門確認", eta: "20:00" },
  { name: "捷運站", detail: "明亮路段", eta: "20:18" },
  { name: "工作室", detail: "停留 40 分", eta: "20:45" },
  { name: "返家", detail: "完成回報", eta: "21:30" },
];

const risks = [
  { id: "battery", label: "手機電量低於 20%", active: false, impact: 12 },
  { id: "route", label: "偏離預設路線", active: false, impact: 20 },
  { id: "night", label: "深夜低人流路段", active: true, impact: 8 },
  { id: "signal", label: "定位訊號不穩", active: false, impact: 10 },
];

const rules = [
  { trigger: "倒數低於 10 分鐘", action: "提醒使用者回報安全" },
  { trigger: "偏離路線或訊號中斷", action: "推送位置給第一順位聯絡人" },
  { trigger: "手動警示", action: "同步通知全部聯絡人並保留事件紀錄" },
];

let logs = [
  { time: "20:10", text: "行程已建立" },
  { time: "20:20", text: "通過捷運站定位點" },
];

const timer = document.querySelector("#timer");
const safeState = document.querySelector("#safeState");
const safetyScore = document.querySelector("#safetyScore");
const tripTitleEl = document.querySelector("#tripTitle");
const tripForm = document.querySelector("#tripForm");
const contactList = document.querySelector("#contactList");
const logList = document.querySelector("#logList");
const routeBoard = document.querySelector("#routeBoard");
const riskList = document.querySelector("#riskList");
const ruleList = document.querySelector("#ruleList");
const arriveButton = document.querySelector("#arrive");

function timeLabel(minutes) {
  return `${String(minutes).padStart(2, "0")}:00`;
}

function calculateScore() {
  const riskPenalty = risks.filter((risk) => risk.active).reduce((sum, risk) => sum + risk.impact, 0);
  const timePenalty = remainingMinutes < 10 ? 18 : remainingMinutes < 20 ? 8 : 0;
  const alertPenalty = alertState === "alert" ? 32 : 0;
  return Math.max(0, 100 - riskPenalty - timePenalty - alertPenalty);
}

function renderState() {
  const score = calculateScore();
  timer.textContent = timeLabel(remainingMinutes);
  tripTitleEl.textContent = tripTitle;
  safeState.textContent = alertState === "alert" ? "警示中" : score < 72 ? "注意" : "正常";
  safeState.style.color = alertState === "alert" ? "var(--red)" : "var(--ink)";
  safetyScore.textContent = `${score} 分`;
  safetyScore.className = score < 72 || alertState === "alert" ? "attention" : "";
}

function renderRoute() {
  routeBoard.innerHTML = routeNodes.map((node, index) => {
    const state = index < activeRouteIndex ? "done" : index === activeRouteIndex ? "active" : "";
    const label = index < activeRouteIndex ? "已抵達" : index === activeRouteIndex ? "前往中" : "待抵達";
    return `
      <article class="${state}">
        <span>${label}</span>
        <strong>${node.name}</strong>
        <small>${node.detail} / ${node.eta}</small>
      </article>
    `;
  }).join("");

  const routeDone = activeRouteIndex >= routeNodes.length;
  arriveButton.disabled = routeDone;
  arriveButton.textContent = routeDone ? "行程已完成" : `抵達${routeNodes[activeRouteIndex].name}`;
}

function renderContacts() {
  contactList.innerHTML = contacts.map((contact) => `
    <div class="contact">
      <div>
        <strong>${contact.name}</strong>
        <small>${contact.role}</small>
      </div>
      <span>${contact.status}</span>
    </div>
  `).join("");
}

function renderRisks() {
  riskList.innerHTML = risks.map((risk) => `
    <button class="${risk.active ? "selected" : ""}" type="button" data-risk="${risk.id}">
      <span>${risk.label}</span>
      <strong>-${risk.impact}</strong>
    </button>
  `).join("");

  riskList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const risk = risks.find((item) => item.id === button.dataset.risk);
      risk.active = !risk.active;
      pushLog(`${risk.active ? "啟用" : "解除"}風險：${risk.label}`);
      renderRisks();
      renderState();
    });
  });
}

function renderRules() {
  ruleList.innerHTML = rules.map((rule) => `
    <div class="rule">
      <strong>${rule.trigger}</strong>
      <span>${rule.action}</span>
    </div>
  `).join("");
}

function renderLogs() {
  logList.innerHTML = logs.map((log) => `
    <div class="log">
      <strong>${log.time}</strong>
      <span>${log.text}</span>
    </div>
  `).join("");
}

function pushLog(text) {
  const now = new Date();
  logs.unshift({ time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`, text });
  renderLogs();
}

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(tripForm);
  remainingMinutes = Number(data.get("minutes"));
  tripTitle = data.get("title");
  activeRouteIndex = 1;
  alertState = "normal";
  pushLog(`更新行程：${tripTitle}`);
  renderRoute();
  renderState();
});

document.querySelector("#checkIn").addEventListener("click", () => {
  alertState = "normal";
  pushLog("使用者回報安全");
  renderState();
});

document.querySelector("#delay").addEventListener("click", () => {
  remainingMinutes += 10;
  pushLog("安全倒數延長 10 分鐘");
  renderState();
});

arriveButton.addEventListener("click", () => {
  const arrivedNode = routeNodes[activeRouteIndex];
  if (!arrivedNode) return;

  pushLog(`已抵達節點：${arrivedNode.name}`);
  activeRouteIndex += 1;

  if (activeRouteIndex >= routeNodes.length) {
    alertState = "normal";
    remainingMinutes = Math.max(10, remainingMinutes - 5);
    pushLog("行程完成，已通知緊急聯絡人解除追蹤");
  }
  renderRoute();
  renderState();
});

document.querySelector("#alert").addEventListener("click", () => {
  alertState = "alert";
  pushLog("已發出警示並通知聯絡人");
  renderState();
});

renderRoute();
renderContacts();
renderRisks();
renderRules();
renderLogs();
renderState();
