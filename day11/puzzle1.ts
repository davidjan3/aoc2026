import * as fs from "fs";

function main() {
  const lines = fs.readFileSync("input.txt", "utf-8").split("\n");
  let accs: [number, number][] = [[2026, 2026]];

  lines.reverse();
  let i = 0;
  for (const line of lines) {
    const expr = line.split(" = ")[1];
    const condSplit = expr.split(" if acc ");
    const cond = condSplit.length > 1 ? condSplit[1] : "";
    const term = condSplit[0];
    const gt = !!cond && cond.startsWith(">");
    const condNum = cond ? Number(cond.slice(2)) : 0;
    const condRange = (el: [number, number]): [number, number] | undefined => {
      if (el[1] < el[0]) el = [el[1], el[0]];
      if (!cond) return el;

      if (gt) {
        if (el[0] > condNum) return el;
        if (el[1] > condNum) return [condNum + 1, el[1]];
      } else {
        if (el[1] < condNum) return el;
        if (el[0] < condNum) return [el[0], condNum - 1];
      }
    };

    const newAccs: [number, number][] = [];
    const insert = (el: [number, number]) => {
      if (el[1] < el[0]) el = [el[1], el[0]];

      for (const acc of newAccs) {
        if ((el[0] <= acc[1] + 1 && el[1] >= acc[1] + 1) || (el[0] <= acc[0] - 1 && el[1] >= acc[0] - 1)) {
          acc[0] = Math.min(el[0], acc[0]);
          acc[1] = Math.max(el[1], acc[1]);
          return;
        }
      }
      newAccs.push(el);
    };

    for (let i = accs.length - 1; i >= 0; i--) {
      const acc = accs[i];
      if (!acc) continue;

      const removeRange = condRange(acc);
      if (removeRange !== acc) {
        if (removeRange)
          insert(removeRange[0] !== acc[0] ? [acc[0], removeRange[0] - 1] : [removeRange[1] + 1, acc[1]]);
        else insert(acc);
      }

      const res0 = term.includes("+") ? acc[0] - Number(term.split(" + ")[1]) : Number(term.split(" - ")[0]) - acc[0];
      const res1 = term.includes("+") ? acc[1] - Number(term.split(" + ")[1]) : Number(term.split(" - ")[0]) - acc[1];
      const addRange = condRange([res0, res1]);
      if (addRange) insert(addRange);
    }

    accs = newAccs;

    for (let i = accs.length - 2; i >= 0; i--) {
      const acc0 = accs[i];
      for (let j = accs.length - 1; j >= i + 1; j--) {
        const acc1 = accs[j];
        if ((acc1[0] <= acc0[1] + 1 && acc1[1] >= acc0[1] + 1) || (acc1[0] <= acc0[0] - 1 && acc1[1] >= acc0[0] - 1)) {
          acc0[0] = Math.min(acc0[0], acc1[0]);
          acc0[1] = Math.max(acc0[1], acc1[1]);
          accs.splice(j, 1);
        }
      }
    }

    console.log(i++, accs.length);
  }

  console.log(
    accs.length,
    accs.reduce((sum, acc) => sum + acc[1] - acc[0] + 1, 0),
  );
}

main();
