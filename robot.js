// THE ROBOT GAME ON THE HOME PAGE

// Each letter is one pixel, and a dot is empty.
// Change the letters to redraw the robot!
const robot = [
  "..YYYYYY..",
  ".YYYYYYYY.",
  ".YKKKKKKY.",
  ".YKCKKCKY.",
  ".YKKKKKKY.",
  "..YYYYYY..",
  ".RRRRRRRR.",
  "R.RRRRRR.R",
  "R.RRRRRR.R",
  "..WWWWWW..",
  "..WW..WW..",
  "..YY..YY..",
];
const coin = [
  ".YYYY.",
  "YYWWYY",
  "YWYYYY",
  "YWYYYY",
  "YYYYYY",
  ".YYYY.",
];
// Which color each letter means
const colors = { Y: "#ffcf3f", K: "#11132f", C: "#5fe0ff", R: "#ff6b57", W: "#e8e6c8" };

const pen = document.querySelector("canvas").getContext("2d");
const ground = 78;       // how far down the ground starts
const jumpHeight = 34;
const jumpTime = 650;    // in milliseconds (1000 = one second)
let coins = 0;
let jumpStart = null;    // null means the robot is standing still
let gotCoin = false;

function box(color, x, y, width, height) {
  pen.fillStyle = color;
  pen.fillRect(x, y, width, height);
}

function drawPicture(picture, x, y, size) {
  picture.forEach((row, down) => {
    [...row].forEach((letter, across) => {
      if (letter !== ".") box(colors[letter], x + across * size, y + down * size, size, size);
    });
  });
}

function drawWorld(height) {
  box("#11132f", 0, 0, 192, 96);                         // night sky
  [[12,14],[34,34],[58,10],[70,42],[118,18],[131,46],[143,8],[181,36],[104,30],[8,50]]
    .forEach(([x, y]) => box("#e8e6c8", x, y, 1, 1));    // stars
  box("#e8e6c8", 158, 10, 12, 16);                       // moon
  box("#e8e6c8", 156, 12, 16, 12);
  box("#c9c59c", 160, 14, 3, 3);
  box("#c9c59c", 165, 19, 2, 2);
  for (let x = 0; x < 192; x += 4) {                     // far and near hills
    const far = 4 * Math.round((22 + 10 * Math.sin(x / 19)) / 4);
    const near = 4 * Math.round((11 + 7 * Math.sin(x / 13 + 2)) / 4);
    box("#2c3278", x, ground - far, 4, far);
    box("#434aa3", x, ground - near, 4, near);
  }
  box("#ff6b57", 0, ground, 192, 18);                    // ground
  box("#5fe0ff", 0, ground, 192, 3);
  for (let x = 0; x < 192; x += 16) {                    // bricks
    box("#a83d3f", x, ground + 3, 1, 7);
    box("#a83d3f", x + 8, ground + 11, 1, 7);
  }
  box("#a83d3f", 0, ground + 10, 192, 1);
  if (!gotCoin) drawPicture(coin, 90, 24, 2);
  drawPicture(robot, 86, ground - 24 - height, 2);
}

function animate(now) {
  const progress = Math.min(Math.max((now - jumpStart) / jumpTime, 0), 1);
  const height = Math.round(4 * jumpHeight * progress * (1 - progress));
  if (height > 22 && !gotCoin) {
    gotCoin = true;
    coins += 1;
    document.querySelector("#score").textContent = "Coins: " + coins;
  }
  if (progress < 1) {
    drawWorld(height);
    requestAnimationFrame(animate);
  } else {
    jumpStart = null;
    gotCoin = false;
    drawWorld(0);
  }
}

document.querySelector("#game").addEventListener("click", () => {
  if (jumpStart !== null) return;                        // already jumping
  jumpStart = performance.now();
  requestAnimationFrame(animate);
});

drawWorld(0);
