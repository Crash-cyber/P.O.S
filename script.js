const milkshake=[{name:"Mango Graham"},{name:"Chocolatey"},{name:"Cookies Tornado"},{name:"Ube Cloud"},{name:"Berry Eclipse"}];
const noncoffee=[{name:"Dark Cocoa",price:59},{name:"Milo Drink",price:59},{name:"Milk Oreo",price:59}];
const fries=[{name:"Solo Fries",price:40},{name:"Overload Fries",price:95}];
const coffee=[{name:"Iced Caramel Macchiatto",price:79},{name:"Salted Caramel",price:79},{name:"Dark Mocha",price:79},{name:"White Chocolate Mocha",price:79},{name:"Spanish Latte",price:79},{name:"Biscoff Latte",price:89}];
const fruitsoda=[{name:"Magic Potion"},{name:"Azulre Glimmer"},{name:"Purple Galaxy"},{name:"Feiry Sparkle"},{name:"Emerald Glitz"}];
const hotdogs=[{name:"Cheesy Hotdog",price:39},{name:"Regular Hotdog",price:35},{name:"Sizzle Hotdog",price:20}];
const frappey=[{name:"Chuckie Float",sizes:[{label:"12oz",p:35},{label:"16oz",p:45}]},{name:"Coke Float",sizes:[{label:"12oz",p:29},{label:"16oz",p:39}]}];
const waffles=[{name:"Caramel Spread",price:50},{name:"Nutella Spread",price:55},{name:"Cookies & Cream",price:55},{name:"Banana Nutella",price:65},{name:"Biscoff Cream",price:65},{name:"Biscoff Dreamy Bliss",price:75}];
const samyang=[{name:"Spicy Plain",price:109},{name:"Cheesy Spicy",price:125},{name:"Cheesy w/ Fries",price:165}];
const addons=[{name:"Egg",price:15},{name:"Spam",price:35},{name:"Nori",price:25},{name:"ALL",price:65}];
const icecream=[{name:"Ice Cream",price:10}];
const milktea=[{name:"MANGO_CC"},{name:"RED_VV"},{name:"WINTERMELON"},{name:"CHOCOLATE"},{name:"OKINAWA"},{name:"TARO"},{name:"MATCHA"},{name:"BLACK_FRST"},{name:"COOKIES_CRM"}];

let currentOrder=[];
let pendingOrders=JSON.parse(localStorage.getItem("pendingOrders"))||[];
let salesOrders=JSON.parse(localStorage.getItem("salesLog"))||[];

function escapeHtml(t){return t.replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"}[m]))}

function renderMenus(){
  const mk=document.getElementById("milkshake");
  mk.innerHTML=milkshake.map(m=>`<div class="item-row"><div>${m.name}</div><div><button class="btn" data-name="${m.name} 12oz" data-price="35">12oz ₱35</button><button class="btn" data-name="${m.name} 16oz" data-price="55">16oz ₱55</button></div></div>`).join("");
  document.getElementById("noncoffee").innerHTML=noncoffee.map(i=>`<div class="item-row"><div>${i.name}</div><button class="btn" data-name="${i.name}" data-price="${i.price}">₱${i.price}</button></div>`).join("");
  document.getElementById("fries").innerHTML=fries.map(i=>`<div class="item-row"><div>${i.name}</div><button class="btn" data-name="${i.name}" data-price="${i.price}">₱${i.price}</button></div>`).join("");
  document.getElementById("coffee").innerHTML=coffee.map(i=>`<div class="item-row"><div>${i.name}</div><button class="btn" data-name="${i.name}" data-price="${i.price}">₱${i.price}</button></div>`).join("");
  document.getElementById("fruitsoda").innerHTML=fruitsoda.map(f=>`<div class="item-row"><div>${f.name}</div><div><button class="btn" data-name="${f.name} 12oz" data-price="30">12oz ₱30</button><button class="btn" data-name="${f.name} 16oz" data-price="40">16oz ₱40</button></div></div>`).join("");
  document.getElementById("hotdogs").innerHTML=hotdogs.map(h=>`<div class="item-row"><div>${h.name}</div><button class="btn" data-name="${h.name}" data-price="${h.price}">₱${h.price}</button></div>`).join("");
  document.getElementById("frappey").innerHTML=frappey.map(f=>`<div class="item-row"><div>${f.name}</div><div>${f.sizes.map(s=>`<button class="btn" data-name="${f.name} ${s.label}" data-price="${s.p}">${s.label} ₱${s.p}</button>`).join("")}</div></div>`).join("");
  document.getElementById("waffles").innerHTML=waffles.map(i=>`<div class="item-row"><div>${i.name}</div><button class="btn" data-name="${i.name}" data-price="${i.price}">₱${i.price}</button></div>`).join("");
  document.getElementById("samyang").innerHTML=samyang.map(s=>`<div class="item-row"><div>${s.name}</div><button class="btn" data-name="${s.name}" data-price="${s.price}">₱${s.price}</button></div>`).join("")+`<div><strong>Add-ons</strong><br>${addons.map(a=>`<button class="btn addon" data-name="${a.name}" data-price="${a.price}">${a.name} ₱${a.price}</button>`).join("")}</div>`;
  document.getElementById("icecream").innerHTML=icecream.map(i=>`<div class="item-row"><div>${i.name}</div><button class="btn" data-name="${i.name}" data-price="${i.price}">₱${i.price}</button></div>`).join("");
  document.getElementById("milktea").innerHTML=milktea.map(f=>`<div class="item-row"><div>${f.name}</div><div><button class="btn" data-name="${f.name} 12oz" data-price="39">12oz ₱39</button><button class="btn" data-name="${f.name} 16oz" data-price="49">16oz ₱49</button></div></div>`).join("");
}
renderMenus();

document.body.addEventListener("click",e=>{
  if(e.target.classList.contains("btn")){
    const name=e.target.dataset.name,price=parseFloat(e.target.dataset.price);
    currentOrder.push({name,price});
    renderCurrent();
  }
});

function renderCurrent() {
  const div = document.getElementById("current-pending");
  const totalSpan = document.getElementById("current-total");
  const cashInput = document.getElementById("cash-received");
  const changeSpan = document.getElementById("change-amount");

  let total = 0;
  div.innerHTML = currentOrder.map((item, i) => {
    total += item.price;
    return `<div style="padding-left: 10px">
              <button style="margin-right: 10px; font-weight: bolder;" class="cancel-item" data-index="${i}">x</button>
               ${escapeHtml(item.name)} - <b style="margin-right: 10px">₱${item.price}</b> 
            </div>`;
  }).join("");

  totalSpan.textContent = total.toFixed(2);

  // Update change when cash input changes
  cashInput.addEventListener("input", () => {
    let cash = parseFloat(cashInput.value) || 0;
    let change = cash - total;
    changeSpan.textContent = change >= 0 ? change.toFixed(2) : "0";
  });
}

document.getElementById("current-pending").addEventListener("click", e => {
  if (e.target.classList.contains("cancel-item")) {
    const idx = parseInt(e.target.dataset.index);
    currentOrder.splice(idx, 1);
    renderCurrent();
  }
});



// Initial render
renderCurrent();

// RESET CASH + CHANGE
document.getElementById("cash-received").value = "";
document.getElementById("change-amount").textContent = "0.00";

const cashInput = document.getElementById("cash-received");
const changeSpan = document.getElementById("change-amount");

document.querySelectorAll(".cash-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const addAmount = parseFloat(btn.dataset.amount);

    // current cash (default 0)
    let currentCash = parseFloat(cashInput.value) || 0;

    // add instead of replace
    const newCash = currentCash + addAmount;
    cashInput.value = newCash;

    // recalc change
    const total = parseFloat(
      document.getElementById("current-total").textContent
    ) || 0;

    const change = newCash - total;
    changeSpan.textContent = change >= 0 ? change.toFixed(2) : "0.00";
  });
});


document.getElementById("finishBtn").onclick = () => {
  if (!currentOrder.length) {
    alert("No items in the order.");
    return;
  }

  const total = currentOrder.reduce((a, b) => a + b.price, 0);
  const cashInput = document.getElementById("cash-received");
  const cash = parseFloat(cashInput.value);

  // ❌ no cash entered
  if (isNaN(cash) || cash <= 0) {
    alert("Please enter cash received.");
    cashInput.focus();
    return;
  }

  // ❌ insufficient cash
  if (cash < total) {
    alert(`Insufficient cash.\nTotal: ₱${total.toFixed(2)}`);
    cashInput.focus();
    return;
  }

  const customer = prompt("Enter customer name:");
  if (!customer) return;

  const order = {
    customer,
    items: [...currentOrder],
    total,
    cash,
    change: cash - total,

    // for timer
    startTime: Date.now(),

    // for display / logs
    time: new Date().toLocaleString()
  };

  pendingOrders.push(order);
  localStorage.setItem("pendingOrders", JSON.stringify(pendingOrders));

  // clear current order
  currentOrder = [];
  renderCurrent();
  renderPending();

  // reset cash + change
  cashInput.value = "";
  document.getElementById("change-amount").textContent = "0.00";

  document.getElementById("statusMsg").textContent = "Order moved to Pending!";
  setTimeout(() => {
    document.getElementById("statusMsg").textContent = "";
  }, 2000);
};


/* ================= TIMER ================= */

function formatTime(ms){
  const s=Math.floor(ms/1000);
  const m=Math.floor(s/60);
  return `${String(m).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
}

function renderPending(){
  const div = document.getElementById("pending-page");
  if(!div) return;

  if(pendingOrders.length === 0){
    div.innerHTML = "<p>No pending orders.</p>";
    return;
  }

  div.innerHTML = pendingOrders.map((o,i)=>{
    const elapsed = Date.now() - o.startTime;
    const timeText = formatTime(elapsed);

    // color logic for timer AND background
    let color = "green";       // timer text
    let bgColor = "#b6f7ff";   // default card background (light cyan)

    if(elapsed > 600000){      // more than 10 min
      color = "red";
      bgColor = "#fea9b6";     // light red background
    } else if(elapsed > 300000){ // more than 5 min
      color = "orange";
      bgColor = "#fbdaa5";     // light orange background
    }

    return `
      <div class="sale-card" style="background-color: ${bgColor};">
        <p>Customer: <b>${escapeHtml(o.customer)}</b></p>
        <span class="timer ${color}">Waiting: ${timeText}</span>
        <ul>
          ${o.items.map(it=>`<li>${escapeHtml(it.name)} - ₱${it.price}</li>`).join("")}
        </ul>
        <p><b>Total: ₱${o.total}</b></p>
        <button class="done-btn" onclick="markDone(${i})">Mark as Done</button>
      </div>
    `;
  }).join("");
}

function saveOrder(i){
  const order=pendingOrders[i];
  if(!order)return;
  salesOrders.push(order);
  localStorage.setItem("salesLog",JSON.stringify(salesOrders));
  renderSales();
}
function markDone(i){
  const doneOrder=pendingOrders.splice(i,1)[0];
  salesOrders.push(doneOrder);
  localStorage.setItem("pendingOrders",JSON.stringify(pendingOrders));
  localStorage.setItem("salesLog",JSON.stringify(salesOrders));
  renderPending();renderSales();
}


function renderSales() {
  const log = document.getElementById("sales-log");
  const totalDiv = document.getElementById("overall-sales");

  // Overall total for all sales
  const overallTotal = salesOrders.reduce((sum, order) => sum + order.total, 0);
  if (totalDiv) totalDiv.textContent = `Overall Sales: ₱${overallTotal}`;

  if (!salesOrders.length) {
    log.innerHTML = "<p>No sales yet.</p>";
    return;
  }

  log.innerHTML = salesOrders.map((o, i) => `
    <div class="sale-card">
      <div><strong>${o.time}</strong></div>
      <p>Customer: ${escapeHtml(o.customer || "Guest")}</p>
      <ul>${o.items.map(it => `<li>${escapeHtml(it.name)} - ₱${it.price}</li>`).join("")}</ul>
      <p><b>Total: ₱${o.total}</b></p>
      <button class="small-btn remove-btn" onclick="deleteSale(${i})">Remove</button>
    </div>
  `).join("");
}

// Hide the OVERALL SALES
// Ensure overall sales is hidden on page load
const overallSalesDiv = document.getElementById("overall-sales");
overallSalesDiv.style.display = "none";

const toggleBtn = document.getElementById("toggle-overall");

toggleBtn.addEventListener("click", () => {
  // Show the overall sales
  overallSalesDiv.style.display = "inline";
  toggleBtn.textContent = "Showing...";

  // Hide it automatically after 3 seconds
  setTimeout(() => {
    overallSalesDiv.style.display = "none";
    toggleBtn.textContent = "Show Total Sales";
  }, 1500); // 1500ms = 1.5 seconds
});



// Delete sale function stays the same
function deleteSale(i){
  const pass = prompt("Enter password to delete:");
  if(pass === "082705"){
    salesOrders.splice(i,1);
    localStorage.setItem("salesLog", JSON.stringify(salesOrders));
    renderSales();
  }
}

// Clear all button already exists in your HTML
document.getElementById("clearAllBtn").onclick = () => {
  const pass = prompt("Enter password to CLEAR ALL:");
  if(pass === "082705"){
    salesOrders = [];
    localStorage.removeItem("salesLog");
    renderSales();
  }
};

function deleteSale(i){
  const pass = prompt("Enter password to delete:");
  if(pass === "082705"){
    salesOrders.splice(i,1);
    localStorage.setItem("salesLog",JSON.stringify(salesOrders));
    renderSales();
  }
}

function showSection(id){
  document.getElementById("counter").style.display="none";
  document.getElementById("pendingPage").style.display="none";
  document.getElementById("sales").style.display="none";
  document.querySelectorAll("nav a").forEach(a=>a.classList.remove("active"));
  if(id==="counter"){document.getElementById("counter").style.display="flex";document.getElementById("nav-counter").classList.add("active");}
  else if(id==="pendingPage"){document.getElementById("pendingPage").style.display="block";document.getElementById("nav-pending").classList.add("active");renderPending();}
  else{document.getElementById("sales").style.display="block";document.getElementById("nav-sales").classList.add("active");renderSales();}
}


// Get elements
const recordsBtn = document.querySelector("#sales h2 button:nth-child(2)"); // Records button
const recordsPopup = document.getElementById("records-popup");
const closeRecords = document.getElementById("close-records");

// Open popup with password check
recordsBtn.addEventListener("click", () => {
  const pass = prompt("Enter password to view Records:");
  if(pass === "January2505*") {
    renderRecords(); // fill the content dynamically
    recordsPopup.style.display = "flex";
  } else {
    alert("Incorrect password! Access denied.");
  }
});

// Close popup
closeRecords.addEventListener("click", () => {
  recordsPopup.style.display = "none";
});

// Optional: close if click outside content
recordsPopup.addEventListener("click", e => {
  if(e.target === recordsPopup) recordsPopup.style.display = "none";
});





function renderRecords() {
  const datesDiv = document.getElementById("records-dates");
  const list = document.getElementById("records-list");

  if (!salesOrders.length) {
    datesDiv.innerHTML = "";
    list.innerHTML = "<p>No sales records yet.</p>";
    return;
  }

  // Create a map of dates
  const dateMap = {};
  salesOrders.forEach(o => {
    const date = new Date(o.time).toLocaleDateString();
    if (!dateMap[date]) dateMap[date] = [];
    dateMap[date].push(o);
  });

  // Create buttons for each date
  datesDiv.innerHTML = Object.keys(dateMap).sort().map(date => `
    <button class="small-btn" onclick="renderRecordsByDate('${date}')">${date}</button>
  `).join("");

  // Optional: show latest date by default
  const latestDate = Object.keys(dateMap).sort().pop();
  renderRecordsByDate(latestDate);
}


function renderRecordsByDate(date) {
  const list = document.getElementById("records-list");

  const filteredSales = salesOrders.filter(o => {
    return new Date(o.time).toLocaleDateString() === date;
  });

  if (!filteredSales.length) {
    list.innerHTML = `<p>No sales records for ${date}.</p>`;
    return;
  }

  // Total sales for this date
  const totalForDate = filteredSales.reduce((sum, o) => sum + o.total, 0);

  list.innerHTML = `
    <h4>Sales for ${date}</h4>
    <div style="background-color: green;"><p><b>Total Sales: ₱${totalForDate}</b></p></div>
    ${filteredSales.map(o => `
      <div style="border-bottom:1px solid #ddd; padding:6px 0;">
        <strong>${o.time}</strong>
        <p>Customer: ${escapeHtml(o.customer || "Guest")}</p>
        <ul>${o.items.map(it => `<li>${escapeHtml(it.name)} - ₱${it.price}</li>`).join("")}</ul>
        <p style="text-align: right;"><b>Total: ₱${o.total}</b></p>
      </div>
    `).join("")}
  `;
}

function deleteSale(i) {
  const pass = prompt("Enter password to delete:");
  if (pass === "082705") {
    salesOrders.splice(i, 1);
    localStorage.setItem("salesLog", JSON.stringify(salesOrders));
    renderSales();   // update Sales Log
    renderRecords(); // update Records popup
  }
}

document.getElementById("clear-cash").addEventListener("click", () => {
  const cashInput = document.getElementById("cash-received");
  const changeSpan = document.getElementById("change-amount");

  cashInput.value = "";
  changeSpan.textContent = "0.00";
  cashInput.focus();
});



renderPending();
renderSales();
setInterval(renderPending, 1000);
