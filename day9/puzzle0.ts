import * as fs from "fs";

function main() {
  const grid = fs
    .readFileSync("input.txt", "utf-8")
    .split("\n")
    .map((row) => row.split("")) as ("|" | "-" | "F" | "7" | "L" | "J" | "." | "#")[][];

  let solved = 1;
  while (solved > 0) {
    solved = 0;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        if (grid[y][x] !== ".") continue;

        const t = y > 0 ? grid[y - 1][x] : "#";
        const b = y < grid.length - 1 ? grid[y + 1][x] : "#";
        const l = x > 0 ? grid[y][x - 1] : "#";
        const r = x < grid[0].length - 1 ? grid[y][x + 1] : "#";
        let tFree = !"#-LJ".includes(t);
        let bFree = !"#-F7".includes(b);
        let lFree = !"#|7J".includes(l);
        let rFree = !"#|FL".includes(r);
        if (Number(tFree) + Number(bFree) + Number(lFree) + Number(rFree) > 2) {
          tFree = !".#-LJ".includes(t);
          bFree = !".#-F7".includes(b);
          lFree = !".#|7J".includes(l);
          rFree = !".#|FL".includes(r);
        }
        if (Number(tFree) + Number(bFree) + Number(lFree) + Number(rFree) === 2) {
          if (tFree && bFree) grid[y][x] = "|";
          else if (tFree && lFree) grid[y][x] = "J";
          else if (tFree && rFree) grid[y][x] = "L";
          else if (bFree && lFree) grid[y][x] = "7";
          else if (bFree && rFree) grid[y][x] = "F";
          else grid[y][x] = "-";
          solved++;
        }
      }
    }
  }

  let sum = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      sum += { "|": 2, "-": 3, F: 5, "7": 7, L: 11, J: 13, ".": 0, "#": 0 }[grid[y][x]] * (1 + y + 1000 * x);
    }
  }
  console.log(grid.map((row) => row.join("")).join("\n"));
  console.log(sum);
}

main();
