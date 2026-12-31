---
title: Troubleshooting
---

# Troubleshooting

Start with these two:

```bash
docker compose ps
docker compose logs --tail=100 trajectory
```

## `docker compose up` stops with "Set DB_PASSWORD in .env"

A required value in `.env` is empty, or `.env` isn't in the same folder as `docker-compose.yml`. See [Fill in the secrets](./quick-start.md#2-fill-in-the-secrets).

## The app keeps restarting

The last lines of the log say why.

**A message about `JWT_SECRET` or `JWT_REFRESH_SECRET`.** Generate a new one with `openssl rand -hex 32`, put it in `.env`, and run `docker compose up -d`. The two have to be different.

**`password authentication failed for user "trajectory_user"`.** `DB_PASSWORD` changed after the database was created. Put the old one back. If you don't have it, set the database to match `.env`:

```bash
docker compose exec trajectory-db psql -U trajectory_user -d trajectory -c "ALTER USER trajectory_user PASSWORD 'value-from-env'"
docker compose up -d
```

**`Invalid URL`, or a host name that isn't `trajectory-db`.** `DB_PASSWORD` has a character such as `@`, `/` or `#`. Use letters and numbers only, and change it in the database with the command above.

**`Database not ready yet`.** A few of these are normal on the first start. If it goes on, look at `docker compose logs trajectory-db`.

## `port is already allocated`

Something else on the server uses port 3007. Set `APP_PORT` in `.env` to a free one and run `docker compose up -d` again.

## `The container name "/trajectory" is already in use`

There is already a container with that name, probably from an earlier try in another folder. Check with `docker ps -a`. If you don't need it, run `docker rm -f trajectory trajectory-db` and start again. That removes the containers, not the data on your disk.

## The database stops with `database files are incompatible with server`

The PostgreSQL version in `docker-compose.yml` was changed. Put `postgres:16-alpine` back. See [PostgreSQL](./operations.md#postgresql).

## I can't open the page

- Use port 3007, or your `APP_PORT`: `http://<server>:3007`.
- Check it on the server itself: `curl http://localhost:3007/health` should print `"status":"ok"`.
- If that works, a firewall or the proxy is in the way.

## I can't find the setup code

```bash
docker compose logs trajectory | grep -A 3 "setup code"
```

It is only printed while there are no users. After a restart there is a new code and the old one stops working.

If the app shows the sign-in page instead of asking for a code, an account already exists, or only single sign-on is allowed. On version 0.2.0, press **Create an account** to get to the code.

## I'm locked out

**Too many attempts.** Wait 15 minutes. If everyone is blocked at once, Trajectory probably sees your proxy as the visitor. Set `TRUST_PROXY=1`. See [HTTPS](./reverse-proxy.md).

**Single sign-on is down and password sign-in is off.** Set `OAUTH_ALLOW_LOCAL_LOGIN=true` in `.env` and run `docker compose up -d`. This helps people who have a password.

**Forgot a password.** An administrator can set a new one under **Admin**, **Users**.

**The only administrator forgot theirs.** If someone else has an account, make them an administrator, then have them set your password:

```bash
docker compose exec trajectory-db psql -U trajectory_user -d trajectory -c "UPDATE users SET is_instance_admin = true WHERE username = 'their-username'"
```

If nobody else has one, make a bcrypt hash of a new password and store it. Change `New-Passw0rd` and `your-username`:

```bash
hash=$(docker compose exec -T trajectory node --input-type=module -e "import b from 'bcryptjs'; console.log(b.hashSync('New-Passw0rd', 12))")
echo "UPDATE users SET password_hash = '$hash', failed_login_attempts = 0, locked_until = NULL WHERE username = 'your-username';" | docker compose exec -T trajectory-db psql -U trajectory_user -d trajectory
```

It should print `UPDATE 1`. Sign in, then change the password again in **Settings**, since this one is in your shell history.

## Uploads fail

- Files have to be JPEG, PNG, GIF, WebP or PDF, up to 10 MB. HEIC photos have to be saved as JPEG first. Profile photos can be up to 5 MB.
- A `413` error comes from the proxy. In nginx, set `client_max_body_size 12m;`.
- `EACCES` in the log means the container can't write to `data/uploads`. The app fixes the owner when it starts, but can't on some network shares. Use a local disk, or give user ID 1001 write access on the share.

## The copy button or offline reading doesn't work

Browsers only allow these over HTTPS. See [HTTPS](./reverse-proxy.md). You can still select an invite link and copy it by hand.

## The page looks old after an upgrade

Press **Refresh** when the app offers it, or close every tab with Trajectory and open it again.

## Single sign-on

See [If it doesn't work](./sso.md#if-it-doesnt-work).

## Still stuck

Turn on debug detail under **Admin**, **Logs**, and try again. Then [open an issue](https://github.com/trajectoryapp/trajectory/issues/new/choose) with your version, how you run it, and the log. Take out names and anything medical first.
