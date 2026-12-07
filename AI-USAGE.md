# AI Usage - Lab 11

## #1 - Understanding the `useEffect` fetch in `src/useTodos.js`

- **Tool / model:** Claude Code -
- **Files:** `src/useTodos.js` (lines 11-21, marked `// AI-assisted - see AI-USAGE.md #1`)
- **Prompt (verbatim):** "explain this" (with the `useEffect` block selected)
- **What the AI did:** Explained the block line by line: the `[]` dependency array, `AbortController`, the manual `res.ok` check (because `fetch` only rejects on network failure), setting `"ok"` / `"error"` status, ignoring `AbortError`, and why the cleanup function matters (unmount / StrictMode double-run).
- **Kept / changed / rejected:**
  - Kept: the code in `useTodos.js` is unchanged. It is the effect given in the lab README, and the AI did not write or modify it.
  - Changed: nothing.
  - Rejected: nothing.

## Reflection - what did the agent get wrong or do awkwardly?



useSffects(() =>[]]) means it runs the code after first render and never again.

and controller helps handle and cancel requests

nothing it just helped me understand the code we were provided

fetch("/todos.json", { signal: controller.signal }) requests fot the file /todos.json and 

 .then((res) => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json();}) checks if the requst response is anything other than a 200 response and throws an error and if it doesnt 

 .then((data) => { setTodos(data); setStatus("ok"); }) it sets the todo and status and

      .catch((err) => { if (err.name !== "AbortError") setStatus("error"); }); handles s network failures

<!-- TODO: write this in your own words. Ideas, only if true for you:
- Its first suggestion (delete node_modules / package-lock.json) did nothing because neither existed; it only worked out this was a first-time install after seeing the follow-up screenshot.
- It guessed at the cause of the npm error (peer-dependency resolution) without confirming it from the npm debug log.
-->
