import * as fs from "fs";

function main() {
  const lines = fs.readFileSync("input.txt", "utf-8").split("\n");

  const solve = (location: string): [number, number] => {
    const line = lines.find((l) => l.startsWith(location + " "));
    if (line?.includes("is at")) {
      return line
        .split("is at ")[1]
        .split(",")
        .map((el) => Number(el)) as [number, number];
    } else if (line?.includes("from")) {
      const offset = line
        .split(" ")[2]
        .replaceAll("+", "")
        .split(",")
        .map((el) => Number(el)) as [number, number];
      const reference = solve(line.split("from ")[1]);
      return [reference[0] + offset[0], reference[1] + offset[1]];
    } else {
      const references = line!
        .split("between ")[1]
        .split(" and ")
        .map((ref) => solve(ref));
      return [
        (references[1][0] - references[0][0]) / 2 + references[0][0],
        (references[1][1] - references[0][1]) / 2 + references[0][1],
      ];
    }
  };

  console.log(solve("SHOVEL").join(","));
}

main();
