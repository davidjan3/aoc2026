import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const rows = input.split("\n").map((row) =>
    row.split("").reduce((prev, cur, i) => {
      if (cur === "#") {
        prev.push(i);
      }
      return prev;
    }, [] as number[]),
  );

  let count = 0;
  for (let t = 0; t < rows.length; t++) {
    if (rows[t].length < 2) continue;
    for (let l = 0; l < rows.length - 1; l++) {
      for (let r = l + 1; r < rows.length; r++) {
        const b = t + (rows[t][r] - rows[t][l]);
        if (b < rows.length && rows[b].includes(rows[t][l]) && rows[b].includes(rows[t][r])) {
          count++;
        }
      }
    }
  }

  console.log(count);
}

main();
