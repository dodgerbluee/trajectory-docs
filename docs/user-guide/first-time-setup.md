---
title: First-time setup
---

# First-time setup

## Create the first account

1. Open Trajectory in a browser. With no users yet, it asks for a one-time code.
2. Get the code from the server:

   ```bash
   docker compose logs trajectory
   ```

   Look for `setup code`. It has the form `XXXX-XXXX-XXXX`. If the container was restarted, use the last one in the log.
3. Enter the code, then pick a username and password. Email is optional.

Passwords need at least 10 characters. There are no other rules.

This first account is the administrator. The code stops working once the account exists.

## Create a family and add people

A short tour starts after you sign in. You can skip it and do the same by hand:

1. Open **Settings**, **Family**, and press **Create a family**.
2. Press **Add** and enter a name, birthday and gender. A photo is optional. The gender starts on male, so check it. Percentiles depend on it.
3. Trajectory asks if you want to track your own health too. **Add me** makes a record for you. If you say no, **Add yourself** stays on the Family page.

Birth weight, length and due date are on the same form. Birth weight and length become the first points on the growth charts.

## Let others in

Once the first account exists, nobody can sign up on their own. There are three ways to add people:

- **Send an invite link.** On the Family page press **Invite someone**, pick **Parent** or **Read only**, and copy the link. Send it yourself, because Trajectory doesn't send email. A link works once and lasts 7 days. It has the address you have open, so create it from the address they will use, not from `localhost`. You can copy it again only in the same browser tab. If you lose it, cancel the invite and make a new one.
- **Add them yourself.** An administrator presses **Add user** under **Admin**, **Users**, and tells them the username and password. They start without a family, so send an invite link too.
- **Open registration.** An administrator sets **New accounts** to **Anyone** under **Admin**, **Sign-in**. New users start without a family.

If you use [single sign-on](../sso.md), its own **Create accounts** switch decides whether new people get an account.

## Then

- Set the theme, date format, units and accent color under **Settings**, **Appearance**.
- On a phone, use your browser's **Add to Home Screen** or **Install**. Reading offline needs [HTTPS](../reverse-proxy.md).
- Invite your partner as a **Parent**. **Add me** then puts their own record in the same family.
- Read the [user guide](../user-guide.md).
