let demgio = () => {
  const date = new Date();
  const hours = String(date.getHours()).padStart(2, "0"); //nếu chuỗi không đủ 2 kí tự thì chèn 0 và trước
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const second = String(date.getSeconds()).padStart(2, "0");
  let string = hours + ":" + minutes + ":" + second;
  let text = document.getElementsByClassName("clock");
  text[0].innerHTML = string;
};
setInterval(demgio, 1000);
document
  .querySelector(".clock")
  .setAttribute("style", "background-color:green;");
