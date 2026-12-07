import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const links: { [index: string]: string[] } = {};

  for (const row of input.split("\n")) {
    const split = row.split("-");
    const key = split[0];
    const values = split[1].split(",");
    if (!(split[0] in links)) links[key] = values;
    else links[key] = [...new Set([...links[key], ...values])];
    for (const value of values) {
      if (!(value in links)) links[value] = [key];
      else links[value] = [...new Set([...links[value], key])];
    }
  }

  while (Object.keys(links).length > 1) {
    const toDel = Object.keys(links).filter((key) => links[key].length < 4);
    toDel.forEach((key) => {
      delete links[key];
    });
    Object.keys(links).forEach((key) =>
      toDel.forEach((key2) => {
        const index = links[key].indexOf(key2);
        if (index > -1) links[key].splice(index, 1);
      }),
    );
  }

  console.log(Object.keys(links)[0]);
}

main();
