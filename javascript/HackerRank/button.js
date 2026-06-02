const number_arr = [1, 2, 3, 6, 9, 8, 7, 4];

var offset = 0;

const btn5 = document.getElementById("btn5");
const btns = ["btn1", "btn2", "btn3", "btn6", "btn9", "btn8", "btn7", "btn4"];

btn5.addEventListener("click", () => {
  offset = (offset + 1) % 8;

  for (var i = 0; i <= 7; i++) {
    document.getElementById(btns[i]).innerHTML = number_arr[(i - offset + 8) % 8];
  }
});
