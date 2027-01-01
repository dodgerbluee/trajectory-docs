# Trajectory docs

The documentation site for [Trajectory](https://github.com/trajectoryapp/trajectory), published at <https://trajectoryapp.github.io/trajectory-docs/>. It is built with [Docusaurus](https://docusaurus.io/).

You need Node.js 20 or newer.

```bash
npm ci
npm start
```

`npm start` opens the site at `http://localhost:3000/trajectory-docs/` and reloads as you edit. Before you open a pull request, run `npm run build`. It fails on broken links.

Pages are in `docs/`, and `sidebars.ts` sets their order. Pushing to `main` publishes the site.

Write plain sentences, check each claim against the app, and make sure every command can be pasted as it is.

## Licence

[PolyForm Noncommercial 1.0.0](LICENSE), the same as the app: free for noncommercial use, and the source is available. See [NOTICE](NOTICE).
