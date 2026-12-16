// 2-1
const PRICE = 4500;
let qty = 0;

// 2-2
function render() {
  const qtyEl = document.querySelector("#qty");
  const totalEl = document.querySelector("#total");

  qtyEl.textContent = qty;
  totalEl.textContent = `${(PRICE * qty).toLocaleString("ko-KR")}원`;
}

render();
