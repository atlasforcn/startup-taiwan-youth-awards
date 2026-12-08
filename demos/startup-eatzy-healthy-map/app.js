const meals = [
  {id:"green-bowl",no:"01",name:"青田全穀雞肉碗",shop:"青田小廚",price:165,walk:6,art:"#dbe7b4",tags:["plate","whole","lessfried","nosugar"],tagLabels:["我的餐盤","全穀","少油炸"],cal:"約 536 kcal",protein:"32 g",veg:"2.1 份",source:"店家提供 · 06/21"},
  {id:"warm-rice",no:"02",name:"暖日烤鯖糙米飯",shop:"暖日食堂",price:145,walk:9,art:"#f3d58a",tags:["plate","whole","lessfried"],tagLabels:["我的餐盤","糙米","烤製"],cal:"約 612 kcal",protein:"29 g",veg:"1.7 份",source:"Eatzy 估算 · 06/19"},
  {id:"tofu-lab",no:"03",name:"香草豆腐彩蔬盒",shop:"豆研所",price:180,walk:11,art:"#c4ded5",tags:["plate","whole","vegetarian","nosugar"],tagLabels:["蔬食","全穀","無糖"],cal:"約 488 kcal",protein:"24 g",veg:"2.5 份",source:"店家提供 · 06/23"},
  {id:"daily-soup",no:"04",name:"番茄雞肉湯與地瓜",shop:"日日湯室",price:130,walk:13,art:"#efaa91",tags:["lessfried","nosugar"],tagLabels:["少加工","無糖"],cal:"約 462 kcal",protein:"27 g",veg:"1.6 份",source:"Eatzy 估算 · 06/18"},
  {id:"grain-house",no:"05",name:"鹽麴豬里肌十穀飯",shop:"穀日子",price:155,walk:14,art:"#dfc98e",tags:["whole","lessfried"],tagLabels:["十穀飯","非油炸"],cal:"約 648 kcal",protein:"31 g",veg:"1.4 份",source:"店家提供 · 06/20"},
  {id:"color-box",no:"06",name:"五色時蔬蛋白餐盒",shop:"拾色餐桌",price:190,walk:8,art:"#bddc9c",tags:["plate","vegetarian","nosugar"],tagLabels:["我的餐盤","蛋奶素","無糖"],cal:"約 520 kcal",protein:"26 g",veg:"2.8 份",source:"店家提供 · 06/24"}
];
const $=s=>document.querySelector(s);
let activeFilter="all",selectedMeal=meals[0],compareIds=[],cart=[],feedback="";
let toastTimer;
function toast(message){$("#toast").textContent=message;$("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),2800)}
function visibleMeals(){return activeFilter==="all"?meals:meals.filter(m=>m.tags.includes(activeFilter))}
function renderMeals(){
  const list=visibleMeals();$("#resultLabel").textContent=`${$("#locationInput").value.trim()||"目前位置"} · ${list.length} 個餐點`;
  $("#mealResults").innerHTML=list.map(m=>`<article class="meal-card ${m.id===selectedMeal.id?"selected":""}" data-card="${m.id}">
    <div class="meal-art" style="--art:${m.art}"><span>${m.walk} MIN</span></div>
    <div class="meal-info"><div class="meal-top"><small>${m.no} · ${m.shop}</small><strong>$${m.price}</strong></div><h3>${m.name}</h3><p>${m.cal} · 蛋白質 ${m.protein}</p>
    <div class="meal-tags">${m.tagLabels.map(t=>`<span>${t}</span>`).join("")}</div><div class="meal-actions"><button class="choose" data-choose="${m.id}">選這份</button><button class="${compareIds.includes(m.id)?"compare-added":""}" data-compare="${m.id}">${compareIds.includes(m.id)?"已加入比較":"加入比較"}</button></div></div></article>`).join("");
  document.querySelectorAll(".pin").forEach(pin=>{const meal=meals.find(m=>m.id===pin.dataset.meal);pin.hidden=!list.includes(meal);pin.classList.toggle("selected",pin.dataset.meal===selectedMeal.id)});
}
function chooseMeal(id){selectedMeal=meals.find(m=>m.id===id);$("#selectedMealName").textContent=selectedMeal.name;$("#selectedMealMeta").textContent=`步行 ${selectedMeal.walk} 分鐘 · $${selectedMeal.price} · ${selectedMeal.source}`;$("#addToCart").innerHTML=`加入今日餐袋 · $${selectedMeal.price} <span>→</span>`;renderMeals();toast(`已選擇 ${selectedMeal.name}，可調整份量與備註。`)}
function renderCompare(){
  const selected=compareIds.map(id=>meals.find(m=>m.id===id));$("#compareEmpty").hidden=selected.length>0;$("#compareGrid").hidden=selected.length===0;
  if(!selected.length)return;
  const labels=["","價格 / 距離","餐盤元素","熱量（參考）","蛋白質","蔬菜份量","資料來源"];
  $("#compareGrid").innerHTML=`<div class="compare-labels">${labels.map(l=>`<div>${l}</div>`).join("")}</div>${selected.map(m=>`<div class="compare-column"><div class="compare-head"><small>${m.shop}</small><h3>${m.name}</h3><button data-remove-compare="${m.id}">移除</button></div><div><strong>$${m.price}</strong>步行 ${m.walk} 分鐘</div><div>${m.tagLabels.join(" · ")}</div><div><strong>${m.cal}</strong></div><div><strong>${m.protein}</strong></div><div><strong>${m.veg}</strong></div><div class="source-note">${m.source}<br>份量與製程可能改變數值</div></div>`).join("")}`;
}
document.querySelector(".goal-row").addEventListener("click",e=>{const b=e.target.closest(".goal");if(!b)return;document.querySelectorAll(".goal").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderMeals()});
$("#mealResults").addEventListener("click",e=>{const choose=e.target.closest("[data-choose]"),compare=e.target.closest("[data-compare]");if(choose)chooseMeal(choose.dataset.choose);if(compare){const id=compare.dataset.compare;if(compareIds.includes(id))compareIds=compareIds.filter(x=>x!==id);else if(compareIds.length<2)compareIds.push(id);else{toast("一次最多比較 2 份餐點。");return}renderMeals();renderCompare()}});
$("#cityMap").addEventListener("click",e=>{const pin=e.target.closest(".pin");if(pin)chooseMeal(pin.dataset.meal)});
$("#compareGrid").addEventListener("click",e=>{const b=e.target.closest("[data-remove-compare]");if(!b)return;compareIds=compareIds.filter(id=>id!==b.dataset.removeCompare);renderMeals();renderCompare()});
$("#searchNearby").addEventListener("click",()=>{renderMeals();toast(`已更新 ${$("#locationInput").value.trim()||"目前位置"} 15 分鐘內的模擬餐點。`)});
$("#addToCart").addEventListener("click",()=>{cart.push({meal:selectedMeal,rice:$("#riceOption").value,sauce:$("#sauceOption").value,note:$("#orderNote").value.trim()});renderCart();openCart();toast("已加入今日餐袋；客製需求仍需店家確認。")});
function renderCart(){$("#cartCount").textContent=cart.length;$("#cartTotal").textContent=`$${cart.reduce((s,i)=>s+i.meal.price,0)}`;$("#placeOrder").disabled=!cart.length;$("#cartItems").innerHTML=cart.length?cart.map((item,index)=>`<div class="cart-item"><div><strong>${item.meal.name}</strong><small>${item.rice} · ${item.sauce}${item.note?` · ${item.note}`:""}</small></div><button data-remove-cart="${index}">移除</button></div>`).join(""):'<p class="empty-cart">還沒有餐點。先從地圖選一份午餐。</p>'}
function openCart(){$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true")}
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#closeCartBackdrop").addEventListener("click",closeCart);
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove-cart]");if(!b)return;cart.splice(Number(b.dataset.removeCart),1);renderCart()});
$("#placeOrder").addEventListener("click",()=>{const count=cart.length;cart=[];renderCart();closeCart();toast(`已送出 ${count} 份預訂，等待店家確認餐點與客製需求。`)});
document.querySelector(".feedback-options").addEventListener("click",e=>{const b=e.target.closest("[data-feedback]");if(!b)return;document.querySelectorAll("[data-feedback]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");feedback=b.dataset.feedback;$("#saveFeedback").disabled=false;$("#feedbackState").textContent=`已選：${feedback}`});
$("#saveFeedback").addEventListener("click",()=>{const note=$("#feedbackNote").value.trim();$("#feedbackState").textContent=`已儲存：${feedback}${note?` · ${note}`:""}`;$("#saveFeedback").disabled=true;toast("餐後回饋已儲存，只用於偏好與份量調整。")});
document.querySelectorAll("[data-scroll]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.scroll)?.scrollIntoView({behavior:"smooth"})));
renderMeals();renderCompare();renderCart();
