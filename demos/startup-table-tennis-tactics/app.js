const $ = (selector) => document.querySelector(selector);
let selectedZone = "";
let selectedResult = "";
let points = 24;
let home = 8;
let away = 7;
let toastTimer;

function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2800);
}

document.querySelectorAll(".choices").forEach((group) => {
  group.addEventListener("click", (event) => {
    if (event.target.tagName !== "BUTTON") return;
    group.querySelectorAll("button").forEach((button) => button.classList.remove("selected"));
    event.target.classList.add("selected");
    if (group.dataset.group === "result") selectedResult = event.target.dataset.result;
    updateRecordState();
  });
});

$("#court").addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  $("#court").querySelectorAll("button").forEach((button) => button.classList.remove("selected"));
  event.target.classList.add("selected");
  selectedZone = event.target.dataset.zone;
  $("#zoneValue").textContent = selectedZone;
  updateRecordState();
});

function updateRecordState() {
  const ready = selectedZone && selectedResult;
  $("#recordPoint").disabled = !ready;
  $("#recordPoint").textContent = ready ? "記錄這一分" : "請完成落點與得失分";
  $("#tagProgress").textContent = ready ? "3 / 3" : selectedZone || selectedResult ? "2 / 3" : "1 / 3";
}

$("#recordPoint").addEventListener("click", () => {
  const serve = $('[data-group="serve"] .selected').textContent;
  const third = $('[data-group="third"] .selected').textContent;
  points += 1;
  if (selectedResult === "win") home += 1; else away += 1;
  $("#homeScore").textContent = home;
  $("#awayScore").textContent = away;
  $("#pointCount").textContent = `${points} 分`;
  $("#pointLog").insertAdjacentHTML("afterbegin", `<div><b class="${selectedResult === "win" ? "win" : ""}">${points}</b><p><strong>${serve} → ${third}</strong><small>對手回${selectedZone} · ${selectedResult === "win" ? "我方得分" : "我方失分"}</small></p></div>`);
  toast(`第 ${points} 分已記錄，可在賽後依影片補充細節。`);
  selectedZone = ""; selectedResult = "";
  $("#court").querySelectorAll("button").forEach((button) => button.classList.remove("selected"));
  $('[data-group="result"]').querySelectorAll("button").forEach((button) => button.classList.remove("selected"));
  $("#zoneValue").textContent = "尚未選擇";
  updateRecordState();
});

$("#sendToTraining").addEventListener("click", () => {
  $("#taskTitle").value = "反手短發球後的追身位第三板";
  $("#successRule").value = "每組 8 球中，至少 6 球完成主動進攻並落入指定區域。";
  $("#coachCue").value = "先確認對手回球方向，再決定正手搶攻或反手擰拉；不為追求速度犧牲落點。";
  $("#draftState").textContent = "已帶入 29 球洞察";
  $("#previewTitle").textContent = $("#taskTitle").value;
  $("#previewRule").textContent = $("#successRule").value;
  $("#approveTask").disabled = false;
  $("#training").scrollIntoView({behavior:"smooth"});
  toast("已建立任務草稿，仍需教練確認負荷與成功條件。");
});

$("#taskTitle").addEventListener("input", (event) => $("#previewTitle").textContent = event.target.value || "等待建立任務");
$("#successRule").addEventListener("input", (event) => $("#previewRule").textContent = event.target.value || "—");
$("#approveTask").addEventListener("click", () => {
  $("#taskApproval").classList.add("approved");
  $("#taskApproval strong").textContent = "教練已核准 · 已發送球員";
  $("#approveTask").disabled = true;
  $("#approveTask").textContent = "任務已發送 ✓";
  toast("訓練任務已由教練核准；洞察沒有自動變成球員評分。");
});

document.querySelectorAll("[data-scroll]").forEach((button) => button.addEventListener("click", () => $(button.dataset.scroll)?.scrollIntoView({behavior:"smooth"})));
