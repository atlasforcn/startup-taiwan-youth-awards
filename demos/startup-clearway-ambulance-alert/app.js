const intersections = [
  {
    name: "東門圓環",
    note: "西向車流先行減速，右側路口預警中。",
    x: "22%",
    y: "65%",
    status: "pending"
  },
  {
    name: "勝利路口",
    note: "公車與機車匯入點，建議提早清空外側車道。",
    x: "43%",
    y: "50%",
    status: "pending"
  },
  {
    name: "小東路口",
    note: "號誌優先權待確認，接近醫院路廊。",
    x: "63%",
    y: "36%",
    status: "pending"
  },
  {
    name: "急診入口",
    note: "場域端準備接車與輪床動線。",
    x: "82%",
    y: "24%",
    status: "pending"
  }
];

const drivers = [
  {
    id: "northbound",
    label: "北向駕駛群",
    message: "前方 350 公尺有救護車由右側接近，請減速靠右。",
    acknowledged: false
  },
  {
    id: "rideshare",
    label: "排班計程車",
    message: "急診入口外側車道即將管制，請避開停等區。",
    acknowledged: false
  },
  {
    id: "bus",
    label: "市區公車",
    message: "救護車將通過勝利路口，請延後起步並保持路口淨空。",
    acknowledged: false
  }
];

const routePoints = [
  { x: "16%", y: "72%" },
  { x: "22%", y: "65%" },
  { x: "43%", y: "50%" },
  { x: "63%", y: "36%" },
  { x: "82%", y: "24%" }
];

const statusLabels = {
  pending: "待命",
  warned: "已預警",
  priority: "優先",
  clear: "已清空"
};

let missionActive = false;
let completed = false;
let priorityLevel = 3;
let step = 0;
let eta = 8;
let timer = null;

const ambulance = document.querySelector("#ambulance");
const broadcastBtn = document.querySelector("#broadcastBtn");
const clearCount = document.querySelector("#clearCount");
const clearLogBtn = document.querySelector("#clearLogBtn");
const corridorState = document.querySelector("#corridorState");
const dispatchBtn = document.querySelector("#dispatchBtn");
const driverCount = document.querySelector("#driverCount");
const driverList = document.querySelector("#driverList");
const etaMinutes = document.querySelector("#etaMinutes");
const eventLog = document.querySelector("#eventLog");
const handoffBtn = document.querySelector("#handoffBtn");
const handoffState = document.querySelector("#handoffState");
const intersectionList = document.querySelector("#intersectionList");
const intersectionNodes = [...document.querySelectorAll(".intersection")];
const missionState = document.querySelector("#missionState");
const priorityBtn = document.querySelector("#priorityBtn");
const priorityOutput = document.querySelector("#priorityOutput");
const priorityRange = document.querySelector("#priorityRange");
const resetBtn = document.querySelector("#resetBtn");

function timestamp() {
  return new Intl.DateTimeFormat("zh-TW", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(new Date());
}

function addLog(message) {
  const item = document.createElement("li");
  item.innerHTML = `<time>${timestamp()}</time>${message}`;
  eventLog.prepend(item);
}

function renderIntersections() {
  intersectionList.innerHTML = intersections
    .map((item, index) => {
      const disabled = item.status === "clear" ? "disabled" : "";
      const actionText = item.status === "clear" ? "已完成" : "確認清空";

      return `
        <article class="intersection-card">
          <div>
            <h3>${item.name}</h3>
            <p>${item.note}</p>
          </div>
          <div>
            <span class="tag ${item.status}">${statusLabels[item.status]}</span>
            <button type="button" data-clear="${index}" ${disabled}>${actionText}</button>
          </div>
        </article>
      `;
    })
    .join("");

  intersectionNodes.forEach((node, index) => {
    node.classList.remove("warned", "priority", "clear");
    node.classList.add(intersections[index].status);
  });

  document.querySelectorAll("[data-clear]").forEach((button) => {
    button.addEventListener("click", () => clearIntersection(Number(button.dataset.clear)));
  });
}

function renderDrivers() {
  driverList.innerHTML = drivers
    .map((driver) => {
      const status = driver.acknowledged ? "acknowledged" : "warned";
      const buttonText = driver.acknowledged ? "已確認" : "駕駛確認";
      const disabled = driver.acknowledged ? "disabled" : "";

      return `
        <article class="driver-card ${driver.acknowledged ? "acknowledged" : ""}">
          <div>
            <h3>${driver.label}</h3>
            <p>${driver.message}</p>
          </div>
          <div>
            <span class="tag ${status}">${driver.acknowledged ? "已讓道" : "已播報"}</span>
            <button type="button" data-driver="${driver.id}" ${disabled}>${buttonText}</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-driver]").forEach((button) => {
    button.addEventListener("click", () => acknowledgeDriver(button.dataset.driver));
  });
}

function updateStats() {
  const cleared = intersections.filter((item) => item.status === "clear").length;
  const acknowledged = drivers.filter((driver) => driver.acknowledged).length;

  clearCount.textContent = cleared;
  driverCount.textContent = acknowledged;
  etaMinutes.textContent = eta;
  priorityOutput.textContent = `Level ${priorityLevel}`;
  priorityRange.value = priorityLevel;

  if (completed) {
    missionState.textContent = "交接完成";
    corridorState.textContent = "任務已歸檔";
    dispatchBtn.textContent = "重新播放派遣";
    return;
  }

  if (missionActive) {
    missionState.textContent = "通行協調中";
    corridorState.textContent = `救護車接近第 ${Math.min(step + 1, 4)} 區段`;
    dispatchBtn.textContent = "暫停模擬";
  } else if (step > 0) {
    missionState.textContent = "已暫停";
    corridorState.textContent = "路廊保持預警";
    dispatchBtn.textContent = "繼續模擬";
  } else {
    missionState.textContent = "待派遣";
    corridorState.textContent = "路線尚未啟動";
    dispatchBtn.textContent = "啟動模擬派遣";
  }
}

function moveAmbulance() {
  const point = routePoints[Math.min(step, routePoints.length - 1)];
  ambulance.style.setProperty("--ambulance-x", point.x);
  ambulance.style.setProperty("--ambulance-y", point.y);
}

function warnIntersection(index) {
  const item = intersections[index];

  if (!item || item.status === "clear") {
    return;
  }

  item.status = priorityLevel >= 4 ? "priority" : "warned";
  addLog(`${item.name} 已接收救護車接近預警，狀態更新為「${statusLabels[item.status]}」。`);
  renderIntersections();
}

function clearIntersection(index) {
  const item = intersections[index];

  if (!item || item.status === "clear") {
    return;
  }

  item.status = "clear";
  addLog(`${item.name} 回報路口清空，救護車可保持通行。`);
  renderIntersections();
  updateStats();
}

function acknowledgeDriver(driverId) {
  const driver = drivers.find((item) => item.id === driverId);

  if (!driver || driver.acknowledged) {
    return;
  }

  driver.acknowledged = true;
  addLog(`${driver.label} 已確認收到提醒並完成讓道。`);
  renderDrivers();
  updateStats();
}

function runStep() {
  if (!missionActive) {
    return;
  }

  step += 1;
  eta = Math.max(1, eta - 1);
  moveAmbulance();

  if (step <= intersections.length) {
    warnIntersection(step - 1);
  }

  if (step === 2 && !drivers[0].acknowledged) {
    addLog("語音提醒已推送至北向駕駛群。");
  }

  if (step === 3 && handoffState.textContent === "待通知") {
    handoffState.textContent = "急診預備中";
    addLog("成大急診入口已收到預備交接通知。");
  }

  if (step >= routePoints.length - 1) {
    eta = 1;
    pauseMission();
    corridorState.textContent = "救護車抵達急診入口";
    missionState.textContent = "等待交接";
    handoffBtn.textContent = "完成交接";
    addLog("救護車抵達急診入口，等待完成醫院交接。");
  }

  updateStats();
}

function startMission() {
  if (completed) {
    resetDemo();
  }

  missionActive = true;
  addLog(step === 0 ? "派遣啟動：CW-07 建立預警路廊。" : "派遣模擬繼續執行。");
  warnIntersection(Math.max(step - 1, 0));
  updateStats();

  timer = window.setInterval(runStep, 2200);
}

function pauseMission() {
  missionActive = false;
  window.clearInterval(timer);
  timer = null;
  updateStats();
}

function toggleMission() {
  if (missionActive) {
    pauseMission();
    addLog("中控暫停模擬，現有預警保持有效。");
    return;
  }

  startMission();
}

function raisePriority() {
  priorityLevel = Math.min(5, priorityLevel + 1);
  intersections.forEach((item) => {
    if (item.status === "warned") {
      item.status = "priority";
    }
  });
  addLog(`路廊優先權提升至 Level ${priorityLevel}，沿線號誌與場域端同步加嚴。`);
  renderIntersections();
  updateStats();
}

function broadcastAlert() {
  intersections.forEach((item) => {
    if (item.status === "pending") {
      item.status = priorityLevel >= 4 ? "priority" : "warned";
    }
  });

  addLog("全域預警已發送：沿線路口、駕駛與急診場域同步接收提醒。");
  renderIntersections();
  renderDrivers();
  updateStats();
}

function handleHandoff() {
  if (handoffState.textContent === "待通知") {
    handoffState.textContent = "急診預備中";
    handoffBtn.textContent = "完成交接";
    addLog("醫院端已收到患者資訊與預估抵達時間。");
    return;
  }

  completed = true;
  missionActive = false;
  eta = 0;
  window.clearInterval(timer);
  handoffState.textContent = "交接完成";
  addLog("醫院交接完成，任務流程已封存為事件紀錄。");
  updateStats();
}

function resetDemo() {
  missionActive = false;
  completed = false;
  priorityLevel = 3;
  step = 0;
  eta = 8;
  window.clearInterval(timer);
  timer = null;
  handoffState.textContent = "待通知";
  handoffBtn.textContent = "通知醫院";

  intersections.forEach((item) => {
    item.status = "pending";
  });

  drivers.forEach((driver) => {
    driver.acknowledged = false;
  });

  moveAmbulance();
  renderIntersections();
  renderDrivers();
  updateStats();
  addLog("Demo 已重置，等待下一次模擬派遣。");
}

priorityRange.addEventListener("input", () => {
  priorityLevel = Number(priorityRange.value);
  addLog(`通行優先權手動調整為 Level ${priorityLevel}。`);
  updateStats();
});

intersectionNodes.forEach((node) => {
  node.addEventListener("click", () => clearIntersection(Number(node.dataset.id)));
});

broadcastBtn.addEventListener("click", broadcastAlert);
clearLogBtn.addEventListener("click", () => {
  eventLog.innerHTML = "";
  addLog("事件紀錄已清空，新的追蹤流程從此刻開始。");
});
dispatchBtn.addEventListener("click", toggleMission);
handoffBtn.addEventListener("click", handleHandoff);
priorityBtn.addEventListener("click", raisePriority);
resetBtn.addEventListener("click", resetDemo);

moveAmbulance();
renderIntersections();
renderDrivers();
updateStats();
addLog("ClearWay 中控 demo 就緒：等待派遣啟動。");
