import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");

  const list = input.split("\n");
  const amounts = list.reduce(
    (prev, cur, _) => {
      if (!prev[cur]) prev[cur] = 0;
      prev[cur]++;
      return prev;
    },
    {} as { [index: string]: number },
  );

  const idsSorted = Object.keys(amounts).sort((a, b) => amounts[b] - amounts[a]);
  const product = idsSorted.slice(0, 3).reduce((prev, cur) => prev * Number(cur), 1);

  console.log(product);
}

main();
