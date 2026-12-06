import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const ops = input.split(" ").map((str) => str.slice(1, -1));
  const results = new Set<number>();
  let sum = 0;

  let stackOp = [0];
  let stackRes = [0];
  while (stackOp.length > 0) {
    const prev = stackRes[stackRes.length - 1];
    const op = ops[stackOp[stackOp.length - 1]];
    let next;
    if (!isNaN(Number(op))) {
      next = Number(prev.toString() + op);
    } else if (op.startsWith("*")) {
      next = prev * Number(op.slice(1));
    } else if (op.startsWith("/")) {
      next = Math.trunc(prev / Number(op.slice(1)));
    } else if (op === "oct") {
      next = Number(prev.toString(8));
    } else if (op === "bksp") {
      next = Number(prev.toString().slice(0, -1));
    } else {
      const split = op.split("->");
      next = Number(prev.toString().replaceAll(split[0], split[1]));
    }

    if (results.has(next) || next.toString().length > 4) {
      if (stackOp[stackOp.length - 1] === ops.length - 1) {
        stackOp = stackOp.slice(0, -1);
        stackRes = stackRes.slice(0, -1);
      } else {
        stackOp[stackOp.length - 1]++;
      }
    } else {
      sum += next;
      results.add(next);
      stackRes.push(next);
      stackOp.push(0);
    }
  }
  console.log(sum);
}

main();
