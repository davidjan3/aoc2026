import * as fs from "fs";

/**
 * Shortest route always come out the center.
 * Not every side has a route to every other side.
 * So each room should have 6 costs assigned to it - one for each face combination (bilaterally)
 * When routing, we can establish and cache the costs for each mundane and later recursed room, so that each room just calculates a 5x5 grid of the previously cached results.
 * The routing grid needs 4 values per cell, one for each face. The leftmost face is entry, the rightmost the exit.
 * Faces may not be set if the cell has not been visited from the side that routes to it.
 */

type Pos = [number, number];
type Cell = [number, number, number, number];
const paths = ["01", "02", "03", "12", "13", "23"] as const;
type Path = (typeof paths)[number];
const diffs: Pos[] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
] as const;
const dirs = [0, 1, 2, 3] as const;
type Dir = (typeof dirs)[number];

function main() {
  const roomsRaw = fs.readFileSync("input.txt", "utf-8").split("\n\n\n");
  const roomsMap: { [index: string]: { recursive: string[][]; mundane: string[][] } } = {};
  const costs: { [index: `${string}:${number}:${Path}`]: number } = {};

  for (const room of roomsRaw) {
    const blocks = room.split("\n\n");
    const name = blocks[0].split('Room "')[1].split('":')[0];
    const recursive = blocks[1].split("\n").map((row) => row.split(""));
    const mundane = blocks[2].split("\n").map((row) => row.split(""));
    roomsMap[name] = { recursive, mundane };
  }

  const size = roomsMap["T"].mundane.length;
  const dirEntries: Pos[] = [
    [(size - 1) / 2, 0],
    [size - 1, (size - 1) / 2],
    [(size - 1) / 2, size - 1],
    [0, (size - 1) / 2],
  ];

  const routeMundane = (room: string, start: Dir, dests: Dir[]): (number | undefined)[] => {
    const fields: (string | number)[][] = roomsMap[room].mundane.map((row) => [...row]);
    const result: (number | undefined)[] = dests.map((d) => undefined);
    const startPos = dirEntries[start];
    const destsPos = dests.map((d) => dirEntries[d]);
    let resultCount = 0;
    let explore = [startPos];
    while (explore.length > 0 && resultCount < dests.length) {
      const next: Pos[] = [];
      for (const cur of explore) {
        if (fields[cur[1]][cur[0]] === ".") {
          let min = cur === startPos ? -1 : -2;
          diffs.forEach((d) => {
            if (
              cur[1] + d[1] < 0 ||
              cur[1] + d[1] >= fields.length ||
              cur[0] + d[0] < 0 ||
              cur[0] + d[0] >= fields[0].length
            )
              return;
            const val = fields[cur[1] + d[1]][cur[0] + d[0]];
            if (typeof val === "number") {
              if (val < min || min === -2) min = val;
            } else if (val !== "#") {
              if (!next.find((n) => n[0] === cur[0] + d[0] && n[1] === cur[1] + d[1]))
                next.push([cur[0] + d[0], cur[1] + d[1]]);
            }
          });
          if (min !== -2) {
            fields[cur[1]][cur[0]] = min + 1;
            const destIndex = destsPos.findIndex((d) => d[0] === cur[0] && d[1] === cur[1]);
            if (destIndex !== -1) {
              resultCount++;
              result[destIndex] = min + 1;
            }
          }
        }
      }
      explore = next;
    }
    return result;
  };

  const routeRecursive = (room: string, start: Dir, dests: Dir[], depth: number): (number | undefined)[] => {
    const fields: string[][] = roomsMap[room].recursive.map((row) => [...row]);
    const cells: Cell[][] = roomsMap[room].recursive.map((row) => row.map((c) => [-1, -1, -1, -1]));
    const result: (number | undefined)[] = dests.map((d) => undefined);
    const startPos = dirEntries[start];
    const destsPos = dests.map((d) => dirEntries[d]);
    let resultCount = 0;
    let explore: [Pos, Dir][] = [[startPos, start]];

    while (explore.length > 0 && resultCount < dests.length) {
      const next: [Pos, Dir][] = [];
      for (const cur of explore) {
        const [pos, dir] = cur;
        const field = fields[pos[1]][pos[0]];
        const cell = cells[pos[1]][pos[0]];
        paths
          .filter((p) => p.includes(dir.toString()))
          .forEach((p) => {
            const pathCost = costs[`${field}:${depth - 1}:${p}`];
            if (!pathCost) return;
            const cost = Math.max(cell[dir], 0) + pathCost;
            const outDir = Number(p.replace(dir.toString(), "")) as Dir;
            if (pathCost && (cell[outDir] === -1 || cost < cell[outDir])) {
              cell[outDir] = cost;
              const destIndex = destsPos.findIndex((d, i) => d[0] === pos[0] && d[1] === pos[1] && dests[i] === outDir);
              if (destIndex !== -1) {
                resultCount++;
                result[destIndex] = cost;
              }

              const nextPos: Pos = [pos[0] + diffs[outDir][0], pos[1] + diffs[outDir][1]];
              if (nextPos[1] >= 0 && nextPos[1] < fields.length && nextPos[0] >= 0 && nextPos[0] < fields[0].length) {
                const nextDir = ((outDir + 2) % 4) as Dir;
                if (cells[nextPos[1]][nextPos[0]][nextDir] > cost || cells[nextPos[1]][nextPos[0]][nextDir] === -1) {
                  cells[nextPos[1]][nextPos[0]][nextDir] = cost + 1;
                  next.push([nextPos, nextDir]);
                }
              }
            }
          });
      }
      explore = next;
    }
    return result;
  };

  for (let depth = 0; depth <= 8; depth++) {
    for (const name of Object.keys(roomsMap)) {
      for (const s of dirs) {
        const ends: [Dir, Path][] = paths
          .filter((d) => d.startsWith(s.toString()))
          .map((d) => [Number(d.slice(-1)) as Dir, d]);
        const dists =
          depth === 0
            ? routeMundane(
                name,
                s,
                ends.map((e) => e[0]),
              )
            : routeRecursive(
                name,
                s,
                ends.map((e) => e[0]),
                depth,
              );
        dists.forEach((dist, j) => {
          if (dist !== undefined) {
            costs[`${name}:${depth}:${ends[j][1]}`] = dist;
          }
        });
      }
    }
  }

  console.log(routeRecursive("T", dirs[3], [dirs[1]], 9)[0]);
}

main();
