const size = 5;
let tiles = [];

const board = document.getElementById("board");

// Create board
function init() {
  tiles = [];

  for (let i = 1; i <= size * size - 1; i++) {
    tiles.push(i);
  }

  tiles.push(""); // empty space
  render();
}

function getColor(num) {
  const colors = [
    "#d0e6ff",
    "#ffd6e0",
    "#d8f3dc",
    "#fff3b0",
    "#e4c1f9"
  ];
  return colors[num % colors.length];
}

function render() {
  board.innerHTML = "";

  tiles.forEach((num, index) => {
    const div = document.createElement("div");
    div.classList.add("tile");

    if (num === "") {
      div.classList.add("empty");
    } else {
      div.textContent = num;
      div.style.background = getColor(num);
      div.onclick = () => move(index);
    }

    board.appendChild(div);
  });
}

// Move logic
function move(index) {
  const emptyIndex = tiles.indexOf("");

  const validMoves = [
    index - 1,
    index + 1,
    index - size,
    index + size
  ];

  if (validMoves.includes(emptyIndex)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();
    checkWin();
  }
}

// Shuffle
function shuffle() {
  tiles.sort(() => Math.random() - 0.5);
  render();
}

// Win check
function checkWin() {
  for (let i = 0; i < tiles.length - 1; i++) {
    if (tiles[i] !== i + 1) return;
  }
  alert("🎉 You Win!");
}

init();