import * as fs from "fs";

function main() {
  const program = fs.readFileSync("input.txt", "utf-8");

  const wps = "roygbv";
  let pos = 0;

  for (let c of program) {
    const goal = wps.indexOf(c);
    pos = pos % wps.length < goal ? pos - (pos % wps.length) + goal : pos + (wps.length - (pos % wps.length)) + goal;
  }

  console.log(pos);
}

main();
