---
title: Single sign-on
---

# Single sign-on

Trajectory works with any OpenID Connect provider, such as Authentik, Keycloak, Authelia, Pocket ID or Okta. It uses the authorization code flow with PKCE.

## 1. Create a client at your provider

Make a confidential client (one with a secret) and set the redirect URL to:

```text
https://trajectory.example.com/api/auth/oauth/callback
```

Use the address you open Trajectory with. Behind a reverse proxy, set `TRUST_PROXY=1` first, or Trajectory sends an `http://` address and your provider refuses it. The redirect URL is the same for every provider.

Trajectory asks for the `openid`, `profile` and `email` scopes. `openid` is always included. Your provider has to answer with a signed ID token, which every OpenID Connect provider does. Trajectory uses `sub` to recognise a person, and `preferred_username` and `email` to name the account.

## 2. Add it to Trajectory

Sign in as an administrator, open **Admin**, **Sign-in**, and press **Add provider**.

The form follows the order you set things up in, and has a button to copy the redirect URL from step 1, which it calls the callback address.

| Field | Value |
|---|---|
| Callback address | Copy it to your provider |
| Scopes | Separated by commas. The default suits most providers. |
| Address | The issuer URL. For Authentik: `https://auth.example.com/application/o/<slug>/` |
| Client ID and Client secret | From your provider |
| Name on the button | What people see, such as `Home login` |
| Your current password | Confirms that it is you |
| Create accounts | On: anyone your provider lets in gets an account. Off: they need one already. |
| On | Shows it on the sign-in page |

It works as soon as you save. New accounts start without a family, so send them an invite link too.

Limit who can use the client at your provider if you leave **Create accounts** on.

## Or use environment variables

These set up one provider without the Admin page:

```bash title=".env"
OAUTH_PROVIDER=authentik
OAUTH_CLIENT_ID=<client id>
OAUTH_CLIENT_SECRET=<client secret>
OAUTH_ISSUER_URL=https://auth.example.com/application/o/trajectory/
```

| Variable | Default | What it does |
|---|---|---|
| `OAUTH_PROVIDER` | not set | `authentik` or `generic_oidc` |
| `OAUTH_SCOPES` | `openid,profile,email` | Separated by commas |
| `OAUTH_AUTO_REGISTER` | `true` | `false` stops new accounts |
| `OAUTH_ALLOW_LOCAL_LOGIN` | `true` | `false` turns off username and password sign-in for everyone except administrators. Ignored while there is no provider. |

A provider from the Admin page wins over one from the environment with the same identifier.

Administrators can always use a password, so that they can fix a provider that stopped working. The sign-in page has **Administrator password** for that. Versions before 0.3.0 turned it off for them too.

## The first account

With password sign-in on, the first account still needs the [setup code](./user-guide/first-time-setup.md). If you set `OAUTH_ALLOW_LOCAL_LOGIN=false` before anyone has an account, the first person to sign in with single sign-on becomes the administrator.

## Existing accounts

To add single sign-on to your own account, open **Settings**, **Account** and press **Connect**. **Disconnect** is there too, unless single sign-on is your only way in.

If someone's email or username matches an existing account, Trajectory asks for that account's password the first time they use single sign-on, before it links the two. It never links them on its own. After that, either way of signing in works. An account has one single sign-on link at a time, so linking it again replaces the old one. That is also how you reconnect people after you reinstall your provider.

An administrator can disconnect someone else under **Admin**, **Users**: press the person, then **Disconnect**. They are signed out and use their password from then on. They need to have one first. To keep someone out, disable the account instead, because they can connect again.

An account that was made by single sign-on has no password to confirm with. An administrator can set one under **Admin**, **Users**.

## If it doesn't work

- **The provider says the redirect URL is wrong.** Compare the one it received with the one you set. If it starts with `http://` or has the wrong host name, set `TRUST_PROXY=1` and check that your proxy passes `X-Forwarded-Proto` and the host name. See [HTTPS](./reverse-proxy.md).
- **"Sign-in service is currently unavailable."** The `trajectory` container can't load `<issuer>/.well-known/openid-configuration`. Check the address, and that the container can reach your provider by that name.
- **"Sign-in verification failed."** The issuer or client ID doesn't match, the server's clock is off, or the provider sent no ID token.

The log has the full reason: `docker compose logs trajectory`.
