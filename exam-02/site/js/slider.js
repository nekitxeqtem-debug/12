const reviews = [
  'Иван.А - За два месяца научился свободно говорить',
  'Мария.К - Сдала экзамен по немецкому на B2',
  'Алексей.С - Отличные уроки испанского'
];
let i = 0;

function show() {
  review.textContent = reviews[i];
}

prev.onclick = () => {
  i = (i - 1 + reviews.length) % reviews.length;
  show();
};

next.onclick = () => {
  i = (i + 1) % reviews.length;
  show();
};