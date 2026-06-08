const canvas = document.getElementById("canvas");
const player = canvas.getContext("2d");

let x = 0;
let y = 0;
let vxl = 0;
let vxr = 0;
let vy = 0;

let dragging = false;

function update() {
  player.clearRect(0, 0, player.width, player.height);
  x += vxl;
  x += vxr;
  y += vy;
  player.fillRect(x, y, 2, 2);
  requestAnimationFrame(update);
}

update();

addEventListener("keydown", function (k) {
  if (k.code == "KeyD") vxr = 2;
  if (k.code == "KeyA") vxl = -2;
  if (k.code == "KeyS") vy = 2;
  if (k.code == "KeyW") vy = -2;
  console.log(k.code);
});

addEventListener("keyup", function (k) {
  if (k.code == "KeyD") vxr = 0;
  if (k.code == "KeyA") vxl = 0;
  if (k.code == "KeyS") vy = 0;
  if (k.code == "KeyW") vy = 0;
  console.log(k.code);
});

player.canvas.addEventListener("mousedown", (e) => {
  dragging = true;
});

player.canvas.addEventListener("mouseup", (e) => {
  dragging = false;
});

player.canvas.addEventListener("mousemove", (e) => {
  if (!dragging) return;

  const rect = canvas.getBoundingClientRect();

  x = (e.clientX - rect.left) * (canvas.width / rect.width);
  y = (e.clientY - rect.top) * (canvas.height / rect.height);
});
