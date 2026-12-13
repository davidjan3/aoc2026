import * as fs from "fs";

function main() {
  const grid = fs
    .readFileSync("input.txt", "utf-8")
    .split("\n")
    .map((row) => row.split("").map((c) => (c === "." ? ["|", "-", "F", "7", "L", "J"] : [c]))) as (
    | "|"
    | "-"
    | "F"
    | "7"
    | "L"
    | "J"
    | "#"
  )[][][];

  const topBound = "|LJ";
  const bottomBound = "|F7";
  const leftBound = "-7J";
  const rightBound = "-FL";
  const topBlocking = "-F7";
  const bottomBlocking = "-LJ";
  const leftBlocking = "|FL";
  const rightBlocking = "|7J";
  const total = grid.flat().filter((cell) => cell[0] !== "#").length;

  let solved = 1;
  while (solved > 0) {
    solved = 0;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        if (grid[y][x].length === 1) continue;

        const t = y > 0 ? grid[y - 1][x] : ["#"];
        const b = y < grid.length - 1 ? grid[y + 1][x] : ["#"];
        const l = x > 0 ? grid[y][x - 1] : ["#"];
        const r = x < grid[0].length - 1 ? grid[y][x + 1] : ["#"];

        grid[y][x] = grid[y][x].filter((v) => {
          solved++;
          if (topBound.includes(v) && !t.find((v2) => bottomBound.includes(v2))) return false;
          if (bottomBound.includes(v) && !b.find((v2) => topBound.includes(v2))) return false;
          if (leftBound.includes(v) && !l.find((v2) => rightBound.includes(v2))) return false;
          if (rightBound.includes(v) && !r.find((v2) => leftBound.includes(v2))) return false;

          if (topBlocking.includes(v) && t.every((v2) => bottomBound.includes(v2))) return false;
          if (bottomBlocking.includes(v) && b.every((v2) => topBound.includes(v2))) return false;
          if (leftBlocking.includes(v) && l.every((v2) => rightBound.includes(v2))) return false;
          if (rightBlocking.includes(v) && r.every((v2) => leftBound.includes(v2))) return false;
          solved--;
          return true;
        });
      }
    }

    if (solved > 0) continue;

    const grouped = grid.map((row) => row.map(() => false));
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        if (grid[y][x].length === 1 || grouped[y][x]) continue;

        let x2 = x;
        let y2 = y;
        let groupLen = 0;
        while (true) {
          const cell = grid[y2][x2];
          grouped[y2][x2] = true;
          groupLen++;
          if (y2 > 0 && !grouped[y2 - 1][x2] && cell.every((v) => topBound.includes(v))) y2--;
          else if (y2 < grid.length - 1 && !grouped[y2 + 1][x2] && cell.every((v) => bottomBound.includes(v))) y2++;
          else if (x2 > 0 && !grouped[y2][x2 - 1] && cell.every((v) => leftBound.includes(v))) x2--;
          else if (x2 < grid[0].length - 1 && !grouped[y2][x2 + 1] && cell.every((v) => rightBound.includes(v))) x2++;
          else break;
        }

        if (groupLen <= 2 || groupLen === total) continue;
        grid[y][x] = grid[y][x].filter((v) => {
          solved++;
          if (x2 === x && y2 === y - 1 && topBound.includes(v)) return false;
          if (x2 === x && y2 === y + 1 && bottomBound.includes(v)) return false;
          if (x2 === x - 1 && y2 === y && leftBound.includes(v)) return false;
          if (x2 === x + 1 && y2 === y && rightBound.includes(v)) return false;
          solved--;
          return true;
        });
      }
    }
  }

  let sum = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      sum += { "|": 2, "-": 3, F: 5, "7": 7, L: 11, J: 13, "#": 0 }[grid[y][x][0]] * (1 + y + 1000 * x);
    }
  }

  console.log(grid.map((row) => row.map((cell) => cell[0]).join("")).join("\n"));
  console.log(sum);
}

main();
