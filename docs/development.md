---
title: Development
---

# Development

You need Docker, Git and Node.js. CI uses Node.js 26.

```bash
git clone https://github.com/trajectoryapp/trajectory.git
cd trajectory
cp .env.example .env
npm run install:all
npm run db:start --prefix backend
npm run dev
```

Open `http://localhost:5017`. Vite serves the UI there and passes `/api` to the API on port 5018. The database is on `127.0.0.1:5432`. Both sides reload when you save.

The setup code for the first account is printed in the same terminal. To try it with a made-up family instead, run this before you create an account:

```bash
npm run db:seed --prefix backend
```

It prints the username and password.

[CONTRIBUTING.md](https://github.com/trajectoryapp/trajectory/blob/main/CONTRIBUTING.md) covers tests, commit messages and pull requests.

## This site

The documentation is in [trajectory-docs](https://github.com/trajectoryapp/trajectory-docs).

```bash
git clone https://github.com/trajectoryapp/trajectory-docs.git
cd trajectory-docs
npm ci
npm start
```
