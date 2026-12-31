---
title: What Trajectory is
sidebar_label: Introduction
slug: /
---

import ThemedImage from '@theme/ThemedImage';

# Trajectory

Trajectory is a web app for keeping your family's medical records on your own server. You log doctor visits, illnesses, measurements, vaccines and files for each person, and it shows you growth charts, sick days and what is coming up.

It runs as two containers, the app and a PostgreSQL database. There is no hosted version, no telemetry and no account with anyone else.

<ThemedImage
  alt="The Trajectory home page"
  sources={{
    light: 'https://raw.githubusercontent.com/trajectoryapp/trajectory/main/docs/images/home.png',
    dark: 'https://raw.githubusercontent.com/trajectoryapp/trajectory/main/docs/images/home-dark.png',
  }}
/>

## What it does

- **Visits.** Wellness, sick, injury, vision and dental, each with its own fields. Notes, tags, prescriptions, vaccines and attachments on any of them. A visit with a future date is an appointment.
- **Growth.** Height, weight, BMI and head size charts, with siblings drawn at the same age.
- **Illnesses.** What someone had, for how long and how bad it was, with a calendar of sick days for each year.
- **Vaccines.** Every dose and the date it was given, plus scans of vaccine records.
- **Files.** JPEG, PNG, GIF, WebP and PDF, up to 10 MB each.
- **People.** Children and adults. Several users can share a family, and each one can edit or only read.
- **Finding and exporting.** Search across everything, a ZIP export of all records and files, and calendar files for upcoming visits.
- **Sign-in.** Username and password, or [single sign-on](./sso.md) with any OpenID Connect provider.
- **Phones.** Works in a mobile browser, installs to the home screen, and shows records you have already opened when you are offline.

## What it doesn't do

- Percentiles don't adjust for premature birth. You can type in the doctor's number instead.
- It has no vaccine schedule, no reminders, and it never sends email.
- It doesn't encrypt what it stores. Use an encrypted disk if you need that. See [Security](./security.md).
- It doesn't connect to hospital or insurance systems.
- It has no fields for allergies or current medicines. They go in a person's notes.
- There is no import.
- There is no built-in two-factor sign-in. Your single sign-on provider can add it.

Trajectory keeps records. It doesn't give medical advice.

## Where to start

1. [Install it](./quick-start.md)
2. [Set up the first account](./user-guide/first-time-setup.md)
3. [Set up backups](./operations.md)

## Licence

Trajectory is source-available and free for noncommercial use under the [PolyForm Noncommercial License 1.0.0](https://github.com/trajectoryapp/trajectory/blob/main/LICENSE). Running it at home for your family is fine. Selling it, or using it in a business, is not covered.
