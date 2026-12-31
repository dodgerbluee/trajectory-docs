---
title: Security
---

# Security

What Trajectory does to protect your records, and what it leaves to you.

To report a vulnerability, use [GitHub's private form](https://github.com/trajectoryapp/trajectory/security/advisories/new). Please don't open a public issue.

## Your part

- **Use HTTPS** if you open Trajectory from outside your home. Trajectory doesn't provide it. A reverse proxy does. See [HTTPS](./reverse-proxy.md).
- **Encrypt the disk** if someone could take the server. The database, attachments and photos are stored unencrypted, so anyone who can read the disk can read them. LUKS or ZFS encryption works.
- **Encrypt backups** that leave your network.
- **Keep it updated.** Watch the repository for releases on GitHub.
- **Protect `.env`.** Anyone with `JWT_SECRET` can sign in as anyone. `chmod 600 .env` is a good start.

If only your household uses it, a VPN is safer than putting it on the internet.

## What Trajectory does

### Accounts

- The first account needs a code from the server log, so a stranger who finds a new install can't claim it.
- After that, registration is closed. People join with an invite link that works once and expires after 7 days, or an administrator opens registration.
- Passwords are hashed with argon2id and need at least 10 characters. Ones set before version 0.3.0 keep working. They were hashed with bcrypt, and change to argon2id the next time their owner signs in.
- Five failed attempts on one account from one address block that pair for 15 minutes. So do 50 failed attempts from one address in total. Ten failed sign-ins in a row lock the account for 15 minutes, except in a browser where its owner signed in with the password in the last 90 days.
- There is no two-factor sign-in. Use [single sign-on](./sso.md) with a provider that has it.

### Sessions

- An access token lasts 15 minutes. A refresh token lasts 7 days, works once, and is stored hashed in the database.
- Tokens are kept in the browser's local storage and sent in the `Authorization` header. They are never put in a URL.
- The app doesn't sign people in with cookies, so another site can't make requests as you (CSRF). Requests from other sites (CORS) are not enabled.
- A content security policy limits which scripts the page can run.

### Access

- Every record belongs to a person, and every person to a family. The server checks family membership and role on each request.
- Attachments and photos are only sent to signed-in members of that family.
- Administrators can't open other families' records in the app. They can set anyone's password, after entering their own, and whoever runs the server can read the database. Treat both as having full access.

### Network and logs

Trajectory has no telemetry. The server only makes outside requests to a single sign-on provider that you set up. "Add to Google Calendar" opens Google in your browser with that visit's title, date and location.

Request logs hold the method, the path and the visitor's IP address, never what was sent. Administrators can read the last 2,000 under **Admin**, **Logs**. Those are kept in memory and gone after a restart. The container's log also gets the time, method and path of each request, and any errors, but not the IP address.

## On your devices

Trajectory keeps recently loaded records in the browser for offline reading, for up to 7 days, and photos and files for up to 30. Signing out removes them. On a shared computer, always sign out when you are done.

## Laws

Running Trajectory for your own household is record-keeping at home. If you run it for other people, you are responsible for their data under laws such as GDPR. Trajectory has not been assessed for HIPAA or any other standard.
