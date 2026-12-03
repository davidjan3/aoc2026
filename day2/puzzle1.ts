import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const program = input.split("");

  const wps = "roygbv";
  let pos = 0;

  while (program.length > 0) {
    let maxpos = pos;
    let maxindex = -1;
    for (let j = 0; j < program.length; j++) {
      const goal = wps.indexOf(program[j]);
      const option =
        pos % wps.length < goal ? pos - (pos % wps.length) + goal : pos + (wps.length - (pos % wps.length)) + goal;
      if (option > maxpos) {
        maxpos = option;
        maxindex = j;
        if (maxpos - pos == 6) break;
      }
    }
    program.splice(maxindex, 1);
    pos = maxpos;
  }

  console.log(pos);
}

main();
