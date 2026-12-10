import * as fs from "fs";

function main() {
  const lines = fs.readFileSync("input.txt", "utf-8").split("\n");
  const seed = lines[0].split(": ")[1];
  const pStart = Number(lines[1].split(": ")[1]);
  const pLen = Number(lines[2].split(": ")[1]);

  let str = seed;
  let i = 0;
  while (str.length < pStart + pLen) {
    str += [...str.slice(i, i + i + 1)].reverse().join("");
    i++;
  }
  console.log(str.slice(pStart - 1, pStart - 1 + pLen));
}

main();
