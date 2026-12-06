import * as fs from "fs";

function main() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const rows = input.split("\n");

  let count = 0;
  for (const row of rows) {
    for (let len = 1; len <= row.length; len++) {
      let seg = row.slice(0, len);
      let fits = true;
      for (let i = len; i <= row.length; i += len) {
        const seg2 = row.slice(i, i + len);
        for (let j = 0; j < seg2.length; j++) {
          if (seg2.charAt(j) !== "?" && seg2.charAt(j) !== seg.charAt(j)) {
            if (seg.charAt(j) === "?") {
              seg = seg.slice(0, j) + seg2.charAt(j) + seg.slice(j + 1);
            } else {
              fits = false;
              break;
            }
          }
        }
        if (!fits) break;
      }

      if (fits) {
        count += len;
        break;
      }
    }
  }

  console.log(count);
}

main();
