# The drawings

Every picture on the page is written as code here. No stock pictures, no picture generator.

- `kit.cjs`: the colours, and the small tools: a shape with grainy shades (`f`), a sheet of paper, thick lines (`S`), a soft shadow (`ground`)
- `projects.cjs`, `articles.cjs`, `papers.cjs`, `kaggle.cjs`, `wins.cjs`, `teach.cjs`, `grow.cjs`: one function for each drawing, 560 by 440, with nothing behind it
- `draw.cjs`: turns them into the files in `src/own/art`

## A new drawing

1. One object that tells the idea, like a contract on a fishing hook for "finds the hook in a contract".
2. Add a function to one of the files, for example `A.name = () => svg([...])`.
3. `npm i --no-save playwright sharp`, then `node drawings/draw.cjs name`.
4. Use the name in `src/own/content.ts` (`art: 'name'`).

It has to work on the dark and on the light page, so no large shapes in nearly black or pure white.
