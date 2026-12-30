---
title: Reverse proxy and HTTPS
---

# Reverse proxy and HTTPS

Trajectory speaks plain HTTP on port 3007. Put a reverse proxy with a certificate in front of it if you open it from anywhere but your own network. Installing it on a phone and reading offline also need HTTPS.

If you only need it for your household, a VPN such as WireGuard or Tailscale keeps it off the public internet.

## Settings

Add this to `.env` when there is exactly one proxy in front of Trajectory, then run `docker compose up -d`:

```bash title=".env"
TRUST_PROXY=1
```

Trajectory then reads the visitor's address, the scheme and the host name from the headers the proxy sends. Without it, everyone seems to come from the proxy and shares one login limit, and single sign-on gets an `http://` address.

Leave it unset if people connect to port 3007 directly. Otherwise they could send a false address and get around the limits.

The proxy has to pass the original host name and scheme, and allow request bodies over 10 MB for uploads. Trajectory has to be at the root of a host name. A path such as `example.com/trajectory` doesn't work.

## Caddy

```text title="Caddyfile"
trajectory.example.com {
    reverse_proxy 127.0.0.1:3007
}
```

Caddy gets the certificate and sets the headers for you.

## nginx

```nginx
server {
    listen 443 ssl;
    server_name trajectory.example.com;

    ssl_certificate     /etc/letsencrypt/live/trajectory.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/trajectory.example.com/privkey.pem;

    client_max_body_size 12m;

    location / {
        proxy_pass http://127.0.0.1:3007;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}

server {
    listen 80;
    server_name trajectory.example.com;
    return 301 https://$host$request_uri;
}
```

nginx refuses uploads over 1 MB unless you set `client_max_body_size`.

In Nginx Proxy Manager, point a proxy host at port 3007 with scheme `http`, and put `client_max_body_size 12m;` in the **Advanced** tab.

## Keep port 3007 private

With the proxy on the same machine, change the port line in `docker-compose.yml` so that only the proxy can connect:

```yaml
    ports:
      - "127.0.0.1:${APP_PORT:-3007}:5017"
```
