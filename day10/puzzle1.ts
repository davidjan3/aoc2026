import * as fs from "fs";

type Dir = "U" | "R" | "D" | "L";
const moves: Record<Dir, [number, number]> = {
  U: [0, -1],
  R: [1, 0],
  D: [0, 1],
  L: [-1, 0],
};

function main() {
  const labs = fs
    .readFileSync("input.txt", "utf-8")
    .split("\n\n")
    .map((lab) => lab.split("\n").map((row) => row.split("") as ("#" | "." | "@" | "S" | number)[]));

  const labResults = [];
  for (const lab of labs) {
    let goals: [number, number][] = [];
    let bots: [number, number][] = [];
    lab.forEach((row, y) =>
      row.forEach((cell, x) => {
        if (cell === "S") goals.push([x, y]);
        else if (cell === "@") bots.push([x, y]);
      }),
    );
    let done = false;
    while (!done) {
      done = true;
      for (let y = 0; y < lab.length; y++) {
        for (let x = 0; x < lab[0].length; x++) {
          if (lab[y][x] === "S") {
            lab[y][x] = 0;
          } else if (lab[y][x] === "." || lab[y][x] === "@") {
            const val = [lab[y - 1][x], lab[y + 1][x], lab[y][x - 1], lab[y][x + 1]].reduce(
              (prev, cur) =>
                typeof prev === "number" && typeof cur === "number"
                  ? Math.min(prev, cur) + 1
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

    const queue: { g: number; poses: [number, number][]; f: number }[] = [
      { g: 0, poses: bots, f: Math.max(...bots.map((b) => lab[b[1]][b[0]] as number)) },
    ];
    const stateCosts: { [index: string]: number } = {};

    let result = 0;
    while (queue.length && result === 0) {
      const cur = queue.shift()!;

      for (const move of Object.keys(moves) as Dir[]) {
        const poses = cur.poses.map((b) => {
          const diff = moves[move];
          const next = [b[0] + diff[0], b[1] + diff[1]];
          if (typeof lab[next[1]][next[0]] === "number") {
            return next;
          } else return b;
        }) as [number, number][];

        const g = cur.g + 1;
        const h = Math.max(...poses.map((b) => lab[b[1]][b[0]] as number));
        const f = g + h;
        if (h === 0) {
          result = f;
          break;
        }

        const stateString = poses.flat().join("-");
        if (stateString in stateCosts && stateCosts[stateString] <= f) continue;
        stateCosts[stateString] = f;

        const i = queue.findIndex((e) => e.f > f);
        queue.splice(i === -1 ? queue.length : i, 0, { g, poses, f });
      }
    }

    labResults.push(result);
  }

  console.log(labResults.reduce((prev, cur) => prev * cur, 1));
}

main();
