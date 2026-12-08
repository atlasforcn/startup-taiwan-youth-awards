const patients = [
  {
    id: "lin",
    name: "林女士",
    context: "術後第 6 天",
    plan: "腹部術後傷口 · 每日一次",
    nurse: "陳護理師",
    temperature: 37.4,
    pain: 4,
  },
  {
    id: "wu",
    name: "吳先生",
    context: "慢性傷口第 18 天",
    plan: "足部傷口 · 每日兩次",
    nurse: "黃護理師",
    temperature: 36.8,
    pain: 2,
  },
  {
    id: "chen",
    name: "陳女士",
    context: "換藥後第 3 天",
    plan: "手臂傷口 · 隔日一次",
    nurse: "陳護理師",
    temperature: 36.7,
    pain: 1,
  },
];

let queue = [
  { id: "q1", patientId: "lin", name: "林女士", context: "術後第 6 天", priority: "P1", wait: "08 分", reason: "體溫與疼痛上升", status: "pending" },
  { id: "q2", patientId: "liu", name: "劉先生", context: "換藥後第 2 天", priority: "P1", wait: "16 分", reason: "滲液描述改變", status: "pending" },
  { id: "q3", patientId: "wu", name: "吳先生", context: "慢性傷口第 18 天", priority: "P2", wait: "22 分", reason: "照片需重新確認", status: "pending" },
  { id: "q4", patientId: "huang", name: "黃女士", context: "術後第 9 天", priority: "P2", wait: "31 分", reason: "紅腫範圍待確認", status: "pending" },
  { id: "q5", patientId: "chen", name: "陳女士", context: "換藥後第 3 天", priority: "P3", wait: "42 分", reason: "例行追蹤", status: "pending" },
  { id: "q6", patientId: "kao", name: "高先生", context: "術後第 12 天", priority: "P3", wait: "54 分", reason: "照護計畫回報", status: "pending" },
];

let timeline = [
  { time: "09:12", title: "居家紀錄送出", detail: "體溫 37.4°C、疼痛 4/10；照片品質通過基本檢查。" },
  { time: "09:13", title: "系統排入人工複核", detail: "依回報變化列為 P1；未產生診斷或處置指令。" },
  { time: "昨天", title: "護理師完成追蹤", detail: "疼痛 3/10、體溫 36.9°C，維持原照護計畫。" },
];

let selectedPatientId = "lin";
let selectedQueueId = "q1";
let selectedDecision = "call";
let submitted = false;
let photoRetake = 0;

const $ = (selector) => document.querySelector(selector);

function selectedPatient() {
  return patients.find((patient) => patient.id === selectedPatientId) || patients[0];
}

function selectedQueueItem() {
  return queue.find((item) => item.id === selectedQueueId) || queue[0];
}

function getSignals() {
  const symptoms = [...document.querySelectorAll('input[name="symptom"]:checked')].map((input) => input.value);
  const temperature = Number($("#temperature").value);
  const pain = Number($("#painLevel").value);
  const drainage = $("#drainage").value;
  const note = $("#careNote").value.trim();
  return { symptoms, temperature, pain, drainage, note };
}

function riskAssessment() {
  const data = getSignals();
  let score = 0;
  const reasons = [];

  if (data.temperature >= 38) {
    score += 4;
    reasons.push("回報體溫達 38°C 以上");
  } else if (data.temperature >= 37.5) {
    score += 2;
    reasons.push("體溫較高，需比對個人基準");
  }

  if (data.pain >= 7) {
    score += 3;
    reasons.push("疼痛程度高");
  } else if (data.pain >= 5) {
    score += 2;
    reasons.push("疼痛增加");
  }

  if (data.drainage === "cloudy") {
    score += 3;
    reasons.push("回報滲液混濁或顏色改變");
  } else if (data.drainage === "unknown") {
    score += 1;
    reasons.push("滲液狀態無法判斷");
  }

  const signalLabels = {
    redness: "紅的範圍增加",
    heat: "觸感較熱",
    swelling: "腫脹增加",
    drainage: "滲液增加",
  };
  data.symptoms.forEach((symptom) => {
    score += 1;
    reasons.push(signalLabels[symptom]);
  });

  const priority = score >= 7 ? "high" : score >= 3 ? "medium" : "routine";
  const completenessFields = [
    Number.isFinite(data.temperature),
    Number.isFinite(data.pain),
    data.drainage !== "",
    photoRetake >= 0,
    data.note.length >= 8,
  ];
  const completeness = 55 + completenessFields.filter(Boolean).length * 9;

  return { ...data, score, priority, reasons, completeness: Math.min(100, completeness) };
}

function renderPatients() {
  $("#patientList").innerHTML = patients.map((patient) => `
    <button class="patient-card ${patient.id === selectedPatientId ? "active" : ""}" type="button" data-patient="${patient.id}">
      <span>${patient.name.slice(0, 1)}</span>
      <div><strong>${patient.name}</strong><small>${patient.context}</small></div>
      <b aria-hidden="true">›</b>
    </button>
  `).join("");

  document.querySelectorAll("[data-patient]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedPatientId = button.dataset.patient;
      const patient = selectedPatient();
      $("#temperature").value = patient.temperature;
      $("#painLevel").value = patient.pain;
      $("#painValue").textContent = patient.pain;
      $("#assessmentTitle").textContent = `${patient.name} · ${patient.context}`;
      $("#carePlanTitle").textContent = patient.plan;
      $("#carePlanOwner").textContent = `負責護理師：${patient.nurse}`;
      submitted = false;
      $("#draftStatus").textContent = "尚未送出";
      renderPatients();
      renderTriage();
    });
  });
}

function renderTriage() {
  const assessment = riskAssessment();
  const content = {
    high: {
      label: "優先人工複核",
      time: "建議 30 分鐘內由照護團隊聯繫",
      text: "紀錄包含一項以上需優先確認的變化。系統不判斷感染，僅將個案排入前段佇列。",
    },
    medium: {
      label: "當班人工複核",
      time: "建議由當班護理師檢查完整脈絡",
      text: "目前有需要比較的變化，但資料不足以做醫療判斷。",
    },
    routine: {
      label: "依計畫追蹤",
      time: "仍會送交護理師查看",
      text: "沒有觸發原型中的高優先條件；若症狀變化或感到不適，應聯繫照護團隊。",
    },
  }[assessment.priority];

  $("#triageResult").className = `triage-result ${assessment.priority}`;
  $("#triageResult").innerHTML = `
    <span>原型分流結果</span>
    <strong>${content.label}</strong>
    <p>${content.text}</p>
    <div>${content.time}</div>
    <ul>
      ${(assessment.reasons.length ? assessment.reasons : ["尚未回報明顯變化"]).slice(0, 4).map((reason) => `<li>${reason}</li>`).join("")}
    </ul>
  `;
  $("#completeness").textContent = `資料完整度 ${assessment.completeness}%`;
  $("#todaySummary").textContent = `疼痛 ${assessment.pain} / 體溫 ${assessment.temperature.toFixed(1)}°C`;
  renderEvidence(assessment);
}

function renderEvidence(assessment = riskAssessment()) {
  const items = [
    { label: "使用者回報", value: assessment.reasons[0] || "沒有新增警訊", status: assessment.reasons.length ? "check" : "stable" },
    { label: "與昨日比較", value: `疼痛 ${assessment.pain - 3 >= 0 ? "+" : ""}${assessment.pain - 3}；體溫 ${(assessment.temperature - 36.9).toFixed(1)}°C`, status: assessment.pain >= 5 || assessment.temperature >= 37.5 ? "check" : "stable" },
    { label: "照片品質", value: $("#photoQuality").textContent, status: photoRetake % 2 ? "check" : "stable" },
    { label: "系統限制", value: "未做影像診斷；需人工確認範圍、滲液與全身狀態", status: "limit" },
  ];

  $("#evidenceList").innerHTML = items.map((item) => `
    <article class="${item.status}">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
    </article>
  `).join("");
}

function renderQueue() {
  const pending = queue.filter((item) => item.status === "pending");
  $("#queueLabel").textContent = `${pending.length} 筆`;
  $("#heroQueueCount").textContent = String(pending.length).padStart(2, "0");
  $("#urgentCount").textContent = pending.filter((item) => item.priority === "P1").length;
  $("#reviewQueue").innerHTML = queue.map((item) => `
    <button class="queue-card ${item.id === selectedQueueId ? "active" : ""} ${item.status === "done" ? "done" : ""}" type="button" data-queue="${item.id}">
      <span class="queue-priority">${item.status === "done" ? "✓" : item.priority}</span>
      <div><strong>${item.name}</strong><small>${item.context} · ${item.reason}</small></div>
      <span>${item.status === "done" ? "已完成" : `等待 ${item.wait}`}</span>
    </button>
  `).join("");

  document.querySelectorAll("[data-queue]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedQueueId = button.dataset.queue;
      const item = selectedQueueItem();
      $("#reviewName").textContent = `${item.name} · ${item.context}`;
      $("#reviewPriority").textContent = item.priority === "P1" ? "30 分鐘內聯繫" : item.priority === "P2" ? "當班複核" : "依計畫追蹤";
      renderQueue();
    });
  });
}

function renderTimeline() {
  $("#careTimeline").innerHTML = timeline.map((item) => `
    <li><span>${item.time}</span><div><strong>${item.title}</strong><p>${item.detail}</p></div></li>
  `).join("");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function submitAssessment(event) {
  event.preventDefault();
  const assessment = riskAssessment();
  submitted = true;
  $("#draftStatus").textContent = "已送交護理師";

  const currentPatient = selectedPatient();
  const existing = queue.find((item) => item.patientId === currentPatient.id && item.status === "pending");
  const priority = assessment.priority === "high" ? "P1" : assessment.priority === "medium" ? "P2" : "P3";
  const reason = assessment.reasons[0] || "依照護計畫回報";

  if (existing) {
    existing.priority = priority;
    existing.reason = reason;
    existing.wait = "剛剛";
    selectedQueueId = existing.id;
  } else {
    const newItem = {
      id: `q${Date.now()}`,
      patientId: currentPatient.id,
      name: currentPatient.name,
      context: currentPatient.context,
      priority,
      wait: "剛剛",
      reason,
      status: "pending",
    };
    queue.unshift(newItem);
    selectedQueueId = newItem.id;
  }

  timeline.unshift({
    time: new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }),
    title: "今日紀錄已送交護理師",
    detail: `${priority} 排序；資料完整度 ${assessment.completeness}%。分流不是診斷。`,
  });
  renderQueue();
  renderTimeline();
  showToast("紀錄已送交護理師，系統只完成排序，尚未形成醫療決策。");
  $("#review").scrollIntoView({ behavior: "smooth", block: "start" });
}

function confirmDecision() {
  const item = selectedQueueItem();
  if (!item || item.status === "done") return;
  const labels = { track: "持續追蹤", call: "電話評估", refer: "轉介院所" };
  const reason = $("#decisionReason").value.trim();
  item.status = "done";
  timeline.unshift({
    time: new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }),
    title: `護理師決策：${labels[selectedDecision]}`,
    detail: reason || "依照護計畫建立下一步任務。",
  });
  renderQueue();
  renderTimeline();
  showToast("護理決策與依據已記錄，並建立下一個追蹤任務。");
}

function bindEvents() {
  $("#assessmentForm").addEventListener("submit", submitAssessment);
  $("#startAssessment").addEventListener("click", () => $("#assessment").scrollIntoView({ behavior: "smooth" }));
  $("#painLevel").addEventListener("input", () => {
    $("#painValue").textContent = $("#painLevel").value;
    renderTriage();
  });
  $("#temperature").addEventListener("input", renderTriage);
  $("#drainage").addEventListener("change", renderTriage);
  $("#careNote").addEventListener("input", renderTriage);
  document.querySelectorAll('input[name="symptom"]').forEach((input) => input.addEventListener("change", renderTriage));

  $("#retakePhoto").addEventListener("click", () => {
    photoRetake += 1;
    $("#photoQuality").textContent = photoRetake % 2
      ? "照片角度不同 · 建議依原角度重拍"
      : "光線足夠 · 距離可比較";
    renderTriage();
    showToast(photoRetake % 2 ? "已模擬品質警示，護理師會看到需重拍。" : "重拍完成，照片品質條件已通過。");
  });

  document.querySelectorAll("[data-decision]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedDecision = button.dataset.decision;
      document.querySelectorAll("[data-decision]").forEach((item) => item.classList.toggle("selected", item === button));
    });
  });
  $("#confirmDecision").addEventListener("click", confirmDecision);

  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".nav-link").forEach((item) => item.classList.toggle("active", item === button));
    });
  });
}

function init() {
  renderPatients();
  renderTriage();
  renderQueue();
  renderTimeline();
  bindEvents();
}

init();
