import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const ops = input.split(" ").map((str) => str.slice(1, -1));
  const results = new Set<number>();

  const iterateOps = (cur: number, depth: number) => {
    results.add(cur);
    if (depth === 0) return;
    ops.forEach((op) => {
      if (!isNaN(Number(op))) {
        iterateOps(Number(cur.toString() + op), depth - 1);
      } else if (op.startsWith("*")) {
        iterateOps(cur * Number(op.slice(1)), depth - 1);
      } else if (op.startsWith("/")) {
        iterateOps(Math.trunc(cur / Number(op.slice(1))), depth - 1);
      } else if (op === "oct") {
        iterateOps(Number(cur.toString(8)), depth - 1);
      } else if (op === "bksp") {
        iterateOps(Number(cur.toString().slice(0, -1)), depth - 1);
      } else {
        const split = op.split("->");
        iterateOps(Number(cur.toString().replaceAll(split[0], split[1])), depth - 1);
      }
    });
  };

  iterateOps(0, 3);
  const sum = [...results].reduce((prev, cur) => prev + cur);
  console.log(sum);
}

main();
