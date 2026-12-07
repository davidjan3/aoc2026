import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const links: { [index: string]: string[] } = {};

  for (const row of input.split("\n")) {
    const split = row.split("-");
    const key = split[0];
    const values = split[1].split(",");
    if (!(split[0] in links)) links[key] = values;
    else links[key] = [...new Set([...links[key], ...values])];
    for (const value of values) {
      if (!(value in links)) links[value] = [key];
      else links[value] = [...new Set([...links[value], key])];
    }
  }

  const size = Math.sqrt(Object.keys(links).length);
  const toAdd = Object.keys(links).map((k) => [k, links[k].length] as [string, number]);

  let prev = "";
  let layer = [""];
  let grid = new Array(size).fill(0).map(() => new Array(size).fill(""));
  for (let l = 0; l <= size / 2; l++) {
    for (let s = 0; s < 4; s++) {
      for (let c = s === 0 ? 0 : 1; c < size - l * 2 - (s === 3 ? 1 : 0); c++) {
        const x = s === 0 ? l + c : s === 1 ? size - 1 - l : s === 2 ? size - 1 - l - c : l;
        const y = s === 0 ? l : s === 1 ? l + c : s === 2 ? size - 1 - l : size - 1 - l - c;
        if (Math.sqrt(toAdd.length) % 2 === 1) {
          layer = toAdd.filter((e) => e[1] < 4).map((e) => e[0]);
        }
        let index: number;
        if (prev === "") {
          index = toAdd.findIndex((e) => e[1] === 2);
        } else {
          index = toAdd.findIndex((e) => e[1] < 2 && links[prev].includes(e[0]) && layer.includes(e[0]));
          if (index === -1)
            index = toAdd.findIndex((e) => e[1] === 2 && links[prev].includes(e[0]) && layer.includes(e[0]));
        }

        const key = toAdd[index][0];
        toAdd.splice(index, 1);
        toAdd.forEach((e) => {
          if (links[e[0]].includes(key)) {
            e[1]--;
          }
        });
        grid[y][x] = key;
        prev = key;
      }
    }
  }

  let result = [-1, -1];

  const find = (arr: string[][], n: string) => {
    for (let y = 0; y < arr.length; y++) {
      for (let x = 0; x < arr[y].length; x++) {
        if (arr[y][x] === n) return [x, y];
      }
    }
    return [-1, -1];
  };

  const check = (arr: string[][]) => {
    const pos1 = find(arr, "1");
    const pos2 = find(arr, "2");
    const pos3 = find(arr, "3");
    if (pos2[0] < pos1[0] && pos1[0] < pos3[0] && pos1[1] < pos3[1] && pos3[1] < pos2[1]) {
      const scale = (56 - 29) / (pos3[0] - pos2[0]);
      const offsetX = 56 - pos3[0];
      const offsetY = 35 - pos3[1];
      const posR = find(arr, "2026");

      result = [posR[0] * scale + offsetX, posR[1] * scale + offsetY];
      return true;
    }
  };

  for (let rot = 0; rot < 4; rot++) {
    if (check(grid)) break;
    const flippedGrid = new Array(size).fill(0).map(() => new Array(size).fill(-1));
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        flippedGrid[y][x] = grid[y][size - x - 1];
      }
    }
    if (check(flippedGrid)) break;
    const rotatedGrid = new Array(size).fill(0).map(() => new Array(size).fill(-1));
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        rotatedGrid[x][y] = grid[size - y - 1][x];
      }
    }

    grid = rotatedGrid;
  }

  console.log(result.join(","));
}

main();
