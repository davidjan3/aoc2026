import * as fs from "fs";

function main() {
  const lines = fs.readFileSync("input.txt", "utf-8").split("\n");
  let acc = 2026;
  for (const line of lines) {
    const expr = line.split(" = ")[1];
    const condSplit = expr.split(" if acc ");
    const cond = condSplit.length > 1 ? condSplit[1] : "";
    if (cond) {
      const gt = cond.startsWith(">");
      const condNum = Number(cond.slice(2));
      if (!(gt ? acc > condNum : acc < condNum)) continue;
    }

    const term = condSplit[0];
    if (term.includes("+")) {
      acc += Number(term.split(" + ")[1]);
    } else {
      acc = Number(term.split(" - ")[0]) - acc;
    }
  }
  console.log(acc);
}

main();
