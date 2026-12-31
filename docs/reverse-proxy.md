---
title: HTTPS (optional)
---

# HTTPS (optional)

Trajectory works over plain HTTP at `http://<server>:3007`. On your home network you can stop there. What you miss without HTTPS:

- Reading records offline.
- The button that copies an invite link. You can still copy the link by hand.
- Encryption between your browser and the server. Don't open Trajectory to the internet without it.

Trajectory has no HTTPS of its own. A reverse proxy in front of it adds that. If you already run one, point it at port 3007 and check the settings below.

## Settings

Add this to `.env`, then run `docker compose up -d`:

```bash title=".env"
TRUST_PROXY=1
```

Trajectory then takes the visitor's address and `https` from the headers that the proxy sends. Without it, all visitors look like one, so they share a sign-in limit, and [single sign-on](./sso.md) sends your provider an `http://` address.

`1` means one proxy. Only set it if people can't get to port 3007 without going through the proxy. Anyone who can may send a false address and get around the sign-in limit.

## What the proxy has to do

| Setting | Why |
|---|---|
| Pass the original `Host` | Single sign-on builds its address from it |
| Send `X-Forwarded-Proto` and `X-Forwarded-For` | Tells Trajectory about `https` and the visitor's address |
| Allow uploads over 10 MB | nginx stops at 1 MB unless you set `client_max_body_size 12m;` |
| Use a whole host name, such as `trajectory.example.com` | A path such as `example.com/trajectory` doesn't work |

This was tested with version 0.2.2 behind nginx and Caddy. Caddy needs only `reverse_proxy` and the address, because it does the rest by default. For anything else, such as certificates, follow your proxy's own documentation.
