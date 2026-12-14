let price = 1200;
let min = 60;
let qty = 8;

function update() {
  count.textContent = qty;
  total.textContent = Math.round(price * (min / 60) * qty);
}

document.querySelectorAll('.card').forEach(el => {
  el.onclick = () => {
    document.querySelector('.card.active').classList.remove('active');
    el.classList.add('active');
    price = +el.dataset.price;
    update();
  };
});

document.querySelectorAll('.dur').forEach(el => {
  el.onclick = () => {
    document.querySelector('.dur.active').classList.remove('active');
    el.classList.add('active');
    min = +el.dataset.min;
    update();
  };
});

plus.onclick = () => { qty++; update(); };
minus.onclick = () => { if (qty > 1) qty--; update(); };