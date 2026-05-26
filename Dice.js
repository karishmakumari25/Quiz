function rollDice() {
  let r1 = Math.floor(Math.random() * 6) + 1;
  let r2 = Math.floor(Math.random() * 6) + 1;

  let imgPath = "https://upload.wikimedia.org/wikipedia/commons/";

  document.getElementById("img1").src = imgPath + getImg(r1);
  document.getElementById("img2").src = imgPath + getImg(r2);

  if (r1 > r2) {
    document.getElementById("result").innerText = "🚩 Player 1 Winner";
  } else if (r2 > r1) {
    document.getElementById("result").innerText = "Player 2 Winner 🚩";
  } else {
    document.getElementById("result").innerText = "Draw 😅";
  }
}

function getImg(n) {
  let map = {
    1: "1/1b/Dice-1-b.svg",
    2: "5/5f/Dice-2-b.svg",
    3: "b/b1/Dice-3-b.svg",
    4: "f/fd/Dice-4-b.svg",
    5: "0/08/Dice-5-b.svg",
    6: "2/26/Dice-6-b.svg"
  };
  return map[n];
}