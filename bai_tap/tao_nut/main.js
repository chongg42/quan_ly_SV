let parent = document.getElementById("container");
let input_ele;
for (i = 1; i <= 100; i++) {
  input_ele = document.createElement("button");
  input_ele.textContent = "button" + i;
  parent.append(input_ele);
}
