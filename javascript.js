const canvas = document.getElementById("canvas");
const player = canvas.getContext("2d");

let x = 0;
let y = 0;
let vxl = 0;
let vxr = 0;
let vx = 0;
let vy = 0;

function update() {
  player.clearRect(0, 0, canvas.width, canvas.height);
  x += vxl;
  x += vxr;
  y += vy;
  player.fillRect(x, y, 3, 3);
  requestAnimationFrame(update);
}

update();

addEventListener("keydown", function (k) {
  if (k.code == "KeyD") vxr = 1;
  if (k.code == "KeyA") vxl = -1;
  if (k.code == "KeyS") vy = 1;
  if (k.code == "KeyW") vy = -1;
  console.log(k.code);
});

addEventListener("keyup", function (k) {
  if (k.code == "KeyD") vxr = 0;
  if (k.code == "KeyA") vxl = 0;
  if (k.code == "KeyS") vy = 0;
  if (k.code == "KeyW") vy = 0;
  console.log(k.code);
});
