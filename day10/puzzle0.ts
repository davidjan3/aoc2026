import * as fs from "fs";

function main() {
  const labs = fs
    .readFileSync("input.txt", "utf-8")
    .split("\n\n")
    .map((lab) => lab.split("\n").map((row) => row.split("") as ("#" | "." | "@" | "S" | number)[]));

  const labResults = [];
  for (const lab of labs) {
    let goals: [number, number][] = [];
    lab.forEach((row, y) =>
      row.forEach((cell, x) => {
        if (cell === "S") goals.push([x, y]);
      }),
    );
    let done = false;
    while (!done) {
      done = true;
      for (let y = 0; y < lab.length; y++) {
        for (let x = 0; x < lab[0].length; x++) {
          if (lab[y][x] === "." || lab[y][x] === "S") {
            const val = [lab[y - 1][x], lab[y + 1][x], lab[y][x - 1], lab[y][x + 1]].reduce(
              (prev, cur) =>
                typeof prev === "number" && typeof cur === "number"
                  ? Math.min(prev, cur) + 1
                  : cur === "@"
                    ? 1
                    : typeof cur === "number"
                      ? cur + 1
                      : prev,
              "#",
            );
            if (typeof val === "number") {
              lab[y][x] = val;
            } else {
              done = false;
            }
          }
        }
      }
    }
    labResults.push(goals.map((goal) => lab[goal[1]][goal[0]] as number).reduce((prev, cur) => prev + cur, 0));
  }

  console.log(labResults.reduce((prev, cur) => prev * cur, 1));
}

main();
