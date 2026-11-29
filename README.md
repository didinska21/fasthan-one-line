# FastHan in One Line

[![make.fun](https://make.fun/badge/u-rainaaprilia-one-line-that-sells-fasthan-bf0c95ea.svg)](https://make.fun/bounty/u-rainaaprilia-one-line-that-sells-fasthan-bf0c95ea)
[![rank](https://make.fun/badge/u-rainaaprilia-one-line-that-sells-fasthan-bf0c95ea/didinska21/fasthan-one-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-line-that-sells-fasthan-bf0c95ea)
[![reward](https://make.fun/badge/u-rainaaprilia-one-line-that-sells-fasthan-bf0c95ea/didinska21/fasthan-one-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-line-that-sells-fasthan-bf0c95ea)

This entry writes one line of ad copy for FastHan, a free website with PDF and
image tools that runs in your browser with no signup and no install.

> FastHan: free PDF and image tools in your browser — no signup, no install, fix your file right now.

## Run

Use Node.js 22.18 or later. No dependencies or build step are required.

```sh
node main.ts
```

The program creates `/output` if needed and writes `/output/entry.txt` as UTF-8
with no trailing newline. To use another output directory:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The line is 99 characters and 101 UTF-8 bytes. The program checks that it is
nonblank, fits the 120-character limit, and contains no line breaks before writing.

## Verify deterministic output

```sh
MAKEFUN_OUTPUT_DIR=out1 node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
cmp out1/entry.txt out2/entry.txt
```

`cmp` exits successfully when the files are byte-identical. Every run writes
the same line, with no timestamps, randomness, or network access.
