import * as fs from "fs";

function main() {
  const lines = fs.readFileSync("input.txt", "utf-8").split("\n");
  const seed = lines[0].split(": ")[1];
  const pStart = Number(lines[1].split(": ")[1]) + 100000000000000;
  const pLen = Number(lines[2].split(": ")[1]);

  const backtrace = (i: number) => {
    let s = i - seed.length;
    while (s >= 0) {
      const step = Math.floor((-1 + Math.sqrt(1 + 8 * s)) / 2);
      const stepStart = (step * (step + 1)) / 2;
      const stepI = s - stepStart;
      const prevStepI = step - stepI;
      const prevStepStart = step - seed.length;
      s = prevStepStart + prevStepI;
    }

    return s + seed.length;
  };

  let str = "";
  for (let i = pStart - 1; i < pStart - 1 + pLen; i++) {
    str += seed.charAt(backtrace(i));
  }

  console.log(str);
}

main();
