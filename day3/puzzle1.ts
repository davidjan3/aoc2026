import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const rows = input.split("\n").map((row) => row.split("").map((c) => (c === "#" ? 1 : 0)));

  let count = 0;
  for (let y = 0; y < rows.length - 1; y++) {
    for (let x = 0; x < rows.length - 1; x++) {
      if (!rows[y][x]) continue;
      for (let len = 1; len < rows.length; len++) {
        for (let rot = 0; rot < len; rot++) {
          const step0 = len - rot;
          const step1 = rot;
          if (x - step1 < 0 || x + step0 >= rows.length || y + step1 + step0 >= rows.length) continue;
          if (!rows[y + step1][x + step0]) continue;
          if (!rows[y + step1 + step0][x + step0 - step1]) continue;
          if (!rows[y + step0][x - step1]) continue;
          count++;
        }
      }
    }
  }

  console.log(count);
}

main();
