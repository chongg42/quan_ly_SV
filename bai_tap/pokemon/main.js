let ten = document.querySelector("#name");
let form = document.querySelector("#form");
let list = document.querySelector(".list");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  let nem = ten.value;
  let item = document.createElement("li");
  item.textContent = nem;
  list.append(item);
  ten.value = "";
  // để làm trắng có thể sử dụng form.reset
});
