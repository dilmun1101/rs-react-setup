# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Add `@` path alias

- **Did:** Added the `@` → `src` alias in `vite.config.ts` and installed `@types/node`.
- **Options considered:** None; tooling setup only.
- **Decision & justification:** "I added a path alias (@ for src) because it makes file imports shorter and easier to read."
- **Concepts explained:** The `types` list in `tsconfig.json`; `resolve.alias` vs `paths`.
- **TODO:** Add `"node"` to `types` in `tsconfig.json`, then run `pnpm build`.

---

- **Did:** Installed `@commitlint/cli` and `@commitlint/config-conventional`, added `commitlint.config.js` and a Husky `commit-msg` hook.
- **Options considered:** None; tooling setup only.
- **Decision & justification:** "I added commitlint to follow the commit message convention."
- **Concepts explained:** None.
- **TODO:** None.
