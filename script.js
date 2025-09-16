const marketData = [
  { pair: "BTC/USDT", price: 45500, change: -0.68 },
  { pair: "ETH/USDT", price: 3400, change: 0.12 },
  { pair: "ADA/USDT", price: 2.15, change: -1.2 },
  { pair: "SOL/USDT", price: 125, change: 0.55 },
];

function renderTicker() {
  const list = document.getElementById("market-ticker");
  if (!list) return;
  list.innerHTML = "";
  marketData.forEach((m) => {
    const li = document.createElement("li");
    li.className = "flex justify-between";
    li.innerHTML = `<span>${m.pair}</span> <span>$${m.price} <span class="${
      m.change >= 0 ? "text-green-600" : "text-red-600"
    }">${m.change}%</span></span>`;
    list.appendChild(li);
  });
}
setInterval(() => {
  marketData.forEach(m => {
    const rand = (Math.random() - 0.5) * 2;
    m.price = (m.price + rand * 50).toFixed(2);
    m.change = (Math.random() * 2 - 1).toFixed(2);
  });
  renderTicker();
}, 3000);
renderTicker();
