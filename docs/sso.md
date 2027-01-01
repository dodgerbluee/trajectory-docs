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

It works as soon as you save. You can add as many providers as you like, each with its own name. The sign-in page has one button for each, in the order you added them. New accounts start without a family, so send them an invite link too.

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

The provider from the environment works next to the ones from the Admin page, and its button comes last. If a provider saved earlier on the Admin page has the same identifier and is on, only that one is used. To move the one from the environment to the Admin page, add it there under another name, let people connect the new one, and then take the variables out. Connections don't move along.

Administrators can always use a password, so that they can fix a provider that stopped working. The sign-in page has **Administrator password** for that. Versions before 0.3.0 turned it off for them too.

## The first account

With password sign-in on, the first account still needs the [setup code](./user-guide/first-time-setup.md). If you set `OAUTH_ALLOW_LOCAL_LOGIN=false` before anyone has an account, the first person to sign in with single sign-on becomes the administrator.

## Existing accounts

To add single sign-on to your own account, open **Settings**, **Account** and press **Connect** beside a provider. You can connect several. The table there shows which ones, since when, and when you last used each. **Disconnect** removes one and leaves the others. It needs a password that you can sign in with, so that you can't lock yourself out.

If someone's email or username matches an existing account, Trajectory asks for that account's password the first time they use a provider, before it links the two. It never links them on its own. It waits ten minutes, in that browser only. After that, every way of signing in works. Links to other providers don't matter here, and they stay.

An account has one link for each provider. If it is already linked to someone else at that provider, signing in refuses, even with the password. There are two ways on:

- Replace the link: sign in to the account, open **Settings**, **Account**, press **Disconnect** beside the provider and then **Connect**. Both ask for your password.
- Ask an administrator to disconnect it, then sign in with single sign-on again.

If you reinstall your provider and it gives people new IDs, [remove it](#turn-off-or-remove-a-provider) in Trajectory and add it again. Everyone then links their account once more, with their password. Set a password first for people who have none.

A link belongs to the provider it was made with. Someone with the same user ID at another provider is someone else.

An administrator can disconnect someone else under **Admin**, **Users**: press the person, then **Disconnect** beside the provider. They are signed out and use their password or another provider from then on. They need to have a password first. To keep someone out, disable the account instead, because they can connect again.

An account that was made by single sign-on has no password to confirm with. An administrator can set one under **Admin**, **Users**.

## Turn off or remove a provider

Under **Admin**, **Sign-in**, press **Edit** and turn off **On** to pause a provider. Nobody can sign in with it until you turn it on again, and every link stays.

**Remove** deletes the provider and everyone's link to it. Trajectory first says how many people are connected, and how many of them have no other way to sign in. Set a password for those people before you go on. Accounts, passwords, links to other providers and open sessions stay. If you add the same provider again, everyone has to connect again.

Changing a provider's address also means that everyone connects again.

## If it doesn't work

- **The provider says the redirect URL is wrong.** Compare the one it received with the one you set. If it starts with `http://` or has the wrong host name, set `TRUST_PROXY=1` and check that your proxy passes `X-Forwarded-Proto` and the host name. See [HTTPS](./reverse-proxy.md).
- **"Sign-in service is currently unavailable."** The `trajectory` container can't load `<issuer>/.well-known/openid-configuration`. Check the address, and that the container can reach your provider by that name.
- **"Sign-in verification failed."** The issuer or client ID doesn't match, the server's clock is off, or the provider sent no ID token.

The log has the full reason: `docker compose logs trajectory`.
