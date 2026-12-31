---
title: FAQ
---

# FAQ

### Is it free? Is it open source?

It is source-available and free for noncommercial use, under the [PolyForm Noncommercial License](https://github.com/trajectoryapp/trajectory/blob/main/LICENSE). You can read the code, change it and run it at home. The licence doesn't allow commercial use, so it isn't open source by the usual definition.

### Can I use it for adults?

Yes. **Add yourself** makes a record linked to your account. An adult who doesn't have an account can be added like anyone else. From age 18 the visit form leaves out percentiles and head size.

### Does it support kilograms, centimeters and Celsius?

Yes. Pick **kg, cm, °C** under **Settings**, **Appearance**. Each person picks their own, so two people can see the same record in different units.

### Can it work out percentiles for me?

Yes, from the WHO charts under age 2 and the CDC charts from 2 to 20. If you type in the doctor's number, it uses that one. See [Percentiles](./user-guide.md#percentiles).

### Will it remind me about appointments or vaccines?

No. It shows upcoming visits on the Home page, and you can add them to your calendar and get reminders there.

### Can I import my existing records?

There is no import. You enter visits by hand, and can attach the original papers as images or PDFs.

### Where do allergies and regular medicines go?

In the person's notes, which show at the top of their page. They have no fields of their own.

### Can I get my data out?

Yes. **Settings**, **Your data**, **Export** makes a ZIP with JSON, a readable page and all your files. The database is plain PostgreSQL, so you can query it too.

### Can I share with a grandparent or the other parent?

Yes. Send them an invite link and pick **Parent** or **Read only**. Access covers everyone in that family. See [Families and roles](./user-guide.md#families-and-roles).

### Is there a phone app?

There is no app store version. Install it from the browser with **Add to Home Screen**. Without HTTPS it may open as a normal browser tab, and it can't show records offline.

### What does it need to run?

Docker, on amd64 or arm64. It runs two small containers, which together use about 200 MB of memory when idle. See [Install](./quick-start.md).

### Is there an API?

Not a public one. The web app uses a JSON API under `/api`, but it isn't documented, has no API keys, and can change in any release.

### Which languages does it have?

English only. You can pick the date format and the units.

### Does it tell me about new versions?

No, because it never contacts anyone. Watch the [repository](https://github.com/trajectoryapp/trajectory) for releases. The version in the account menu links to its release notes.

### Can I use my own PostgreSQL server?

Yes. Set `DATABASE_URL` on the `trajectory` service in `docker-compose.yml`, and remove the `trajectory-db` service and the `depends_on` lines. It is tested with PostgreSQL 16.

### Can I run it without Docker?

It isn't a supported way to install, but the [development setup](./development.md) shows the parts.

### How do I delete a user?

An administrator opens **Admin**, **Users**, presses the user and chooses **Delete user**. This needs version 0.3.0 or later. It also deletes their own health record and every family nobody else is in, and shows you what goes before you confirm. It can't be undone. If they only shouldn't get in anymore, turn on **Disabled** instead, which keeps everything.

You can delete your own account under **Settings**, **Your data**.

### How can I help?

Report bugs, or send a pull request. [Contributing](https://github.com/trajectoryapp/trajectory/blob/main/CONTRIBUTING.md) explains how. You can also [buy the author a coffee](https://www.buymeacoffee.com/dodgerbluel).
