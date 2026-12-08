const events = [
  { id: "EV-2406", type: "bird", label: "鳥類群聚", confidence: 92, zone: "A1", time: "05:42", x: 31, y: 34, status: "pending", note: "連續 3 次進入稻田北側" },
  { id: "EV-2405", type: "mammal", label: "中型獸類", confidence: 78, zone: "B1", time: "05:36", x: 66, y: 56, status: "pending", note: "距離農路 8 公尺，需確認禁區" },
  { id: "EV-2404", type: "insect", label: "葉面蟲害", confidence: 84, zone: "B2", time: "05:31", x: 78, y: 28, status: "pending", note: "固定葉面相機異常密度上升" },
  { id: "EV-2403", type: "bird", label: "單隻鳥類", confidence: 61, zone: "A2", time: "05:24", x: 45, y: 67, status: "pending", note: "低信心，可能為飛散塑膠" },
  { id: "EV-2402", type: "mammal", label: "小型獸類", confidence: 88, zone: "B1", time: "05:18", x: 59, y: 73, status: "pending", note: "靠近工寮人員區，禁止設備動作" },
];

let interlocks = [
  { id: "people", label: "受控區內無人員", detail: "熱影像與門禁感測器", passed: false },
  { id: "road", label: "道路與工寮禁區已鎖定", detail: "永久地理圍籬", passed: true },
  { id: "limit", label: "機械水平與角度限位正常", detail: "硬體限位回報", passed: true },
  { id: "stop", label: "實體急停與鑰匙開關正常", detail: "需現場人員確認", passed: false },
  { id: "operator", label: "合格操作員已登入", detail: "雙人覆核尚未完成", passed: true },
];

let audit = [
  { time: "05:42", title: "EV-2406 進入人工複核", detail: "鳥類群聚 92%；沒有建立設備動作。" },
  { time: "05:39", title: "人員感測器觸發", detail: "A 區安全互鎖保持鎖定。" },
  { time: "05:20", title: "早班安全檢查", detail: "急停與鑰匙開關待現場確認。" },
];

let selectedEventId = "EV-2406";
let selectedFilter = "all";
let selectedLayer = "events";
let selectedMethod = "observe";
let checkRuns = 0;

const $ = (selector) => document.querySelector(selector);

function selectedEvent() {
  return events.find((event) => event.id === selectedEventId) || events[0];
}

function typeLabel(type) {
  return { bird: "鳥類", mammal: "獸類", insect: "蟲害" }[type];
}

function renderEvents() {
  const filtered = events.filter((event) => selectedFilter === "all" || event.type === selectedFilter);
  const pending = events.filter((event) => event.status === "pending");
  $("#queueCount").textContent = `${pending.length} 待確認`;
  $("#pendingMetric").textContent = String(pending.filter((event) => event.confidence < 85 || event.type === "mammal").length).padStart(2, "0");
  $("#reviewCount").textContent = String(pending.filter((event) => event.confidence < 85 || event.type === "mammal").length).padStart(2, "0");

  $("#eventList").innerHTML = filtered.map((event) => `
    <button class="event-card ${event.id === selectedEventId ? "active" : ""} ${event.status === "done" ? "done" : ""}" type="button" data-event="${event.id}">
      <span class="event-type ${event.type}">${event.status === "done" ? "✓" : typeLabel(event.type)}</span>
      <div><strong>${event.label}</strong><small>${event.zone} · ${event.time} · ${event.note}</small></div>
      <b>${event.confidence}%</b>
    </button>
  `).join("");

  document.querySelectorAll("[data-event]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedEventId = button.dataset.event;
      renderEvents();
      renderReview();
    });
  });
}

function renderMap() {
  $("#mapLayerLabel").textContent = { events: "事件熱區", people: "人員感測", exclusion: "禁射區與限位" }[selectedLayer];
  $("#mapEvents").innerHTML = events.map((event) => {
    const hidden = selectedLayer === "people" && event.zone !== "B1";
    const blocked = selectedLayer === "exclusion" && (event.zone === "B1" || event.zone === "B2");
    return `
      <button
        class="map-event ${event.type} ${event.id === selectedEventId ? "active" : ""} ${hidden ? "dim" : ""} ${blocked ? "blocked" : ""}"
        type="button"
        data-map-event="${event.id}"
        aria-label="${event.label}，${event.zone}，信心 ${event.confidence}%"
        style="left:${event.x}%;top:${event.y}%"
      >${event.confidence}</button>
    `;
  }).join("");
  document.querySelectorAll("[data-map-event]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedEventId = button.dataset.mapEvent;
      renderEvents();
      renderMap();
      renderReview();
    });
  });
}

function renderReview() {
  const event = selectedEvent();
  $("#reviewId").textContent = event.id;
  $("#targetConfidence").textContent = `${event.confidence}%`;
  $("#targetBox").querySelector("span").textContent = event.label;
  $("#eventReview").innerHTML = `
    <div class="review-image ${event.type}">
      <span class="box"><b>${event.label}</b><small>${event.confidence}%</small></span>
      <span class="zone">${event.zone} / CAM-${event.zone === "A1" ? "03" : "06"}</span>
    </div>
    <div class="review-facts">
      <div><span>模型標籤</span><strong>${event.label}</strong></div>
      <div><span>信心</span><strong>${event.confidence}%</strong></div>
      <div><span>事件時間</span><strong>${event.time}</strong></div>
      <div><span>安全情境</span><strong>${event.zone.startsWith("B") ? "接近禁區" : "仍需互鎖"}</strong></div>
    </div>
    <div class="review-note"><b>人工檢查</b><p>${event.note}。模型標籤不能單獨觸發設備。</p></div>
    <button id="markReviewed" type="button" ${event.status === "done" ? "disabled" : ""}>${event.status === "done" ? "已完成複核" : "確認標籤並送往安全檢查"}</button>
  `;
  $("#markReviewed").addEventListener("click", () => {
    event.status = "done";
    addAudit(`${event.id} 完成人工標籤複核`, `確認為${event.label}；仍未建立設備動作。`);
    renderEvents();
    renderReview();
    showToast("標籤已人工確認，下一步仍需通過安全互鎖。");
  });
}

function renderInterlocks() {
  const passed = interlocks.filter((item) => item.passed).length;
  $("#interlockState").textContent = `${passed} / ${interlocks.length} 通過`;
  $("#interlockList").innerHTML = interlocks.map((item) => `
    <article class="${item.passed ? "passed" : ""}">
      <span>${item.passed ? "✓" : "×"}</span>
      <div><strong>${item.label}</strong><small>${item.detail}</small></div>
    </article>
  `).join("");
  updateActionState();
}

function updateActionState() {
  const allPassed = interlocks.every((item) => item.passed);
  const laserSelected = selectedMethod === "laser";
  const actionLock = $("#actionLock");
  const button = $("#createTask");
  const labels = { observe: "持續觀察", audio: "聲響驅離", laser: "雷射任務" };

  if (laserSelected && !allPassed) {
    actionLock.className = "action-lock";
    actionLock.innerHTML = `<span>×</span><div><small>ACTUATION STATE</small><strong>輸出鎖定</strong><p>未通過全部檢查，不能建立雷射相關任務。</p></div>`;
    button.disabled = true;
  } else if (laserSelected && allPassed) {
    actionLock.className = "action-lock ready";
    actionLock.innerHTML = `<span>!</span><div><small>REVIEW STATE</small><strong>可建立人工審查</strong><p>只建立雙人審查工作單，不會啟動設備。</p></div>`;
    button.disabled = false;
  } else {
    actionLock.className = "action-lock neutral";
    actionLock.innerHTML = `<span>○</span><div><small>ACTUATION STATE</small><strong>非雷射工作流</strong><p>仍需依場域規則與人工決策執行。</p></div>`;
    button.disabled = false;
  }
  button.textContent = `建立「${labels[selectedMethod]}」任務`;
}

function renderAudit() {
  $("#auditLog").innerHTML = audit.map((item) => `
    <li><span>${item.time}</span><div><strong>${item.title}</strong><p>${item.detail}</p></div></li>
  `).join("");
}

function addAudit(title, detail) {
  audit.unshift({
    time: new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }),
    title,
    detail,
  });
  audit.splice(6);
  renderAudit();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2500);
}

function bindEvents() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
      renderEvents();
    });
  });
  document.querySelectorAll("[data-layer]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedLayer = button.dataset.layer;
      document.querySelectorAll("[data-layer]").forEach((item) => item.classList.toggle("active", item === button));
      renderMap();
    });
  });
  document.querySelectorAll("[data-method]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedMethod = button.dataset.method;
      document.querySelectorAll("[data-method]").forEach((item) => item.classList.toggle("selected", item === button));
      updateActionState();
    });
  });
  $("#runInterlockCheck").addEventListener("click", () => {
    checkRuns += 1;
    if (checkRuns === 1) interlocks.find((item) => item.id === "people").passed = true;
    if (checkRuns >= 2) interlocks.find((item) => item.id === "stop").passed = true;
    renderInterlocks();
    addAudit("重新檢查安全互鎖", `${interlocks.filter((item) => item.passed).length} / ${interlocks.length} 項通過。`);
    showToast(checkRuns >= 2 ? "全部條件已回報通過，但雷射仍需雙人審查。" : "人員區已清空；急停與鑰匙開關仍待現場確認。");
  });
  $("#createTask").addEventListener("click", () => {
    const labels = { observe: "持續觀察", audio: "聲響驅離", laser: "雷射雙人審查" };
    addAudit(`建立工作單：${labels[selectedMethod]}`, `${selectedEvent().id}；沒有傳送硬體控制訊號。`);
    showToast(`已建立「${labels[selectedMethod]}」工作單；沒有啟動設備。`);
  });
  $("#scanField").addEventListener("click", () => {
    $("#eventCount").textContent = "08";
    $("#consoleTime").textContent = new Date().toLocaleTimeString("zh-TW", { hour12: false });
    addAudit("完成最新田區掃描", "新增 1 筆低信心事件，已排入人工抽查。");
    showToast("掃描完成，新事件只進入人工佇列。");
  });
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".nav-button").forEach((item) => item.classList.toggle("active", item === button));
    });
  });
}

renderEvents();
renderMap();
renderReview();
renderInterlocks();
renderAudit();
bindEvents();
