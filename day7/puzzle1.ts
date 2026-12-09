import * as fs from "fs";

function main() {
  const lines = fs.readFileSync("input.txt", "utf-8").split("\n");
  const terms: { self: string; op: "at" | "between" | "from"; val?: number[]; ref?: string[]; offset?: number[] }[] =
    lines.map((l) => {
      const self = l.split(" is ")[0];
      if (l.includes("is at")) {
        return {
          self,
          op: "at",
          val: l
            .split("is at ")[1]
            .split(",")
            .map((el) => Number(el)) as [number, number],
        };
      } else if (l.includes("from")) {
        return {
          self,
          op: "from",
          offset: l
            .split(" ")[2]
            .replaceAll("+", "")
            .split(",")
            .map((el) => Number(el)) as [number, number],
          ref: [l.split("from ")[1]],
        };
      } else {
        return {
          self,
          op: "between",
          ref: l.split("between ")[1].split(" and "),
        };
      }
    });

  terms.forEach((t) => {
    if (t.op === "from" && !terms.find((t2) => t2.self === t.ref![0])) {
      terms.push({ self: t.ref![0], op: "from", ref: [t.self], offset: [-t.offset![0], -t.offset![1]] });
    } else {
      t.ref?.forEach((r) => {
        if (!terms.find((t2) => t2.self === r)) terms.push({ self: r, op: "at" });
      });
    }
  });

  let todo = terms;
  const xterm = terms.find((t) => t.self === "X");
  while (!xterm!.val) {
    todo = todo.filter((t) => !t.val);
    todo.forEach((t) => {
      const refs = t.ref?.map((r) => terms.find((t2) => t2.self == r)?.val);
      if (refs && !refs?.includes(undefined)) {
        if (t.op === "from") {
          t.val = [refs[0]![0] + t.offset![0], refs[0]![1] + t.offset![1]];
        } else {
          t.val = [(refs[1]![0] - refs[0]![0]) / 2 + refs[0]![0], (refs[1]![1] - refs[0]![1]) / 2 + refs[0]![1]];
        }
        return;
      }

      if (t.op === "between") {
        const cloneTerm = terms.find((t2) => t2.val && t2.op === "between" && t2.ref!.every((r) => t.ref!.includes(r)));
        if (cloneTerm) {
          t.val = cloneTerm.val;
          return;
        }
      }

      if (t.op === "from") {
        const cloneTerm = terms.find((t2) => t2.val && t2.op === "from" && t2.ref![0] === t.ref![0]);
        if (cloneTerm) {
          t.val = [
            cloneTerm.val![0] - cloneTerm.offset![0] + t.offset![0],
            cloneTerm.val![1] - cloneTerm.offset![1] + t.offset![1],
          ];
          return;
        }
      }

      const altVal = terms.find((t2) => t2.val && t2.self === t.self)?.val;
      if (altVal) {
        t.val = altVal;
        return;
      }

      const fromTerm = terms.find((t2) => t2.val && t2.op === "from" && t2.ref?.[0] === t.self);
      if (fromTerm) {
        t.val = [fromTerm.val![0] - fromTerm.offset![0], fromTerm.val![1] - fromTerm.offset![1]];
        return;
      }

      const betweenTerms = terms.filter((t2) => t2.op === "between" && t2.ref?.includes(t.self));
      for (const t2 of betweenTerms) {
        const selfIndex = t2.ref!.findIndex((r) => r === t.self);
        if (t2.val) {
          const term = terms.find((t3) => t3.val && t3.self === t2.ref![(selfIndex + 1) % 2]);
          if (term) {
            if (selfIndex === 0) {
              t.val = [t2.val![0] - (term.val![0] - t2.val![0]), t2.val![1] - (term.val![1] - t2.val![1])];
            } else {
              t.val = [t2.val![0] + (t2.val![0] - term.val![0]), t2.val![1] + (t2.val![1] - term.val![1])];
            }
            return;
          }
        }

        const cloneTerms = terms.filter(
          (t3) => t3.self === t2.self && t2.op === "between" && t3.ref?.includes(t2.ref![(selfIndex + 1) % 2]),
        );
        for (const t3 of cloneTerms) {
          const clone = t3.ref!.find((r) => r !== t2.ref![(selfIndex + 1) % 2]);
          const val = terms.find((t4) => t4.self === clone && t4.val)?.val;
          if (val) {
            t.val = val;
            return;
          }
        }
      }

      if (t.op === "between") {
        const [leftOffsets, rightOffsets] = t.ref!.map((ref) => {
          const offsets = [{ from: ref, offset: [0, 0] }];
          const fromTerms = terms.filter((t2) => t2.op === "from" && (t2.self === ref || t2.ref![0] === ref));
          fromTerms.forEach((t2) => {
            if (t2.self === ref) offsets.push({ from: t2.ref![0], offset: t2.offset! });
            else offsets.push({ from: t2.self, offset: [-t2.offset![0], -t2.offset![1]] });
          });
          return offsets;
        });
        const midpoints = terms.filter((t2) => t2.val && t2.op === "between");
        const pairs = midpoints.flatMap((t2) =>
          t2.ref!.map((ref, i) => ({
            val: t2.val!,
            left: leftOffsets.find((o) => o.from === ref)?.offset,
            right: rightOffsets.find((o) => o.from === t2.ref![1 - i])?.offset,
          })),
        );
        const match = pairs.find((p) => p.left && p.right);
        if (match) {
          t.val = [
            match.val[0] + (match.left![0] + match.right![0]) / 2,
            match.val[1] + (match.left![1] + match.right![1]) / 2,
          ];
          return;
        }
      }
    });
  }

  console.log(xterm!.val.join(","));
}

main();
