---
title: User guide
---

# User guide

There are four main pages: **Home**, **Visits**, **Illness** and **Trends**. On a computer they are in the sidebar with each person below them. On a phone they are along the bottom, with **+** for a new visit.

## Visits

Press **Log a visit**, pick who it was for and what kind:

| Kind | What it records |
|---|---|
| Wellness | Height, weight, BMI, head size, percentiles, blood pressure, heart rate |
| Sick | Illness, symptoms, temperature, start and end dates |
| Injury | What happened, where on the body, treatment |
| Vision | Refraction for each eye, glasses or contacts ordered |
| Dental | Procedure, cavities, X-rays, fluoride, sealants |

You can add any of these sections to any visit, as well as **Vaccines** and **Prescriptions**. Every visit also takes a time, location, doctor, notes, tags and files.

A sick visit can add the illness to the illness list at the same time, so it counts towards sick days.

### Appointments

Give a visit a future date and it becomes an appointment. It shows under **Coming up** on the Home page. After the date has passed, the Home page asks you to add how it went.

Trajectory doesn't send reminders. To get them, put the visit in your calendar: open the visit's **More** menu and pick **Add to device calendar** (an `.ics` file) or **Add to Google Calendar**. **Export to calendar** on the Visits page makes one `.ics` file of everything upcoming. These are copies, so they don't change when you edit the visit.

### Notes view and history

Switch the Visits page from **List** to **Notes** to read only what was written down. At the bottom of a visit, **Change history** lists who changed what and when. Press an entry to see before and after.

## Growth and trends

Charts are drawn from the measurements in visits, plus birth weight and length. To record a weight you took at home, log a wellness visit with only that filled in. The **Measure** shortcut on a phone opens that form.

- **Trends** compares everyone at the same age, or shows one person with siblings in gray.
- Each person's **Growth** tab has the same charts and a table of the numbers.
- Press a chart to make it bigger.

### Percentiles

Trajectory calculates percentiles from a child's age, sex and measurements. It uses the [WHO charts](https://www.cdc.gov/growthcharts/who-data-files.htm) under age 2 and the [CDC charts](https://www.cdc.gov/growthcharts/cdc-data-files.htm) from 2 to 20, as the CDC recommends. The shaded band on a percentile chart is the 25th to 75th percentile.

- When you fill in a visit, the calculated number shows in gray, marked "auto". Leave the field empty to use it.
- If you type in the doctor's number, Trajectory shows that one instead.
- BMI is worked out from height and weight from age 2. BMI percentiles start at 2, and head size percentiles stop there.
- Percentiles go by birthday, even for a child born early. The doctor may adjust for that, so type in their number.
- A percentile can jump around the second birthday, because the charts change.

### Units

Pick **lb, in, °F** or **kg, cm, °C** under **Settings**, **Appearance**. It only changes what you see and type, so each person in a family can pick their own. Until you pick, Trajectory goes by your browser's language and region.

## Illnesses

Press **Log an illness** on the Illness page. You can pick more than one illness from the list. For anything that isn't on it, pick **Other** and name it in the notes. Set the dates, highest temperature, symptoms and a severity from 1 to 10. Link it to a sick visit if there was one.

Leave **Ended** empty while someone is sick. They show as sick across the app until you press **Mark as recovered**.

The calendar shows each sick day of the year. With one person picked, the shade is how severe it was.

## Vaccines

Tick vaccines on a visit when they are given. If one isn't in the list, type it under **Another vaccine**. You can add the dose there too, such as `HPV 2nd dose`. The person's **Vaccines** tab lists each vaccine with every date it was given. You can upload scans of vaccine records on the same tab.

Trajectory doesn't know the vaccine schedule and doesn't tell you what is due.

## Files

Add JPEG, PNG, GIF, WebP or PDF files, up to 10 MB each, to a visit or as a vaccine record. A person's **Documents** tab shows all of theirs in one place.

## Search

Search is in the header. It looks through people, visits and illnesses, including notes, doctors, locations, tags, vaccines and medicines. It doesn't read inside files.

## Families and roles

Each person belongs to one family. You can create more than one family, and you can be a member of several.

| Role | See records | Add and edit records | Invite and remove members | Rename or delete the family |
|---|---|---|---|---|
| Owner | Yes | Yes | Yes | Yes |
| Parent | Yes | Yes | Yes | No |
| Read only | Yes | No | No | No |

Access is for the whole family. You can't hide one person from a member. If you need that, put them in a separate family. **Move to** in a person's menu moves them and their records.

Only the owner of a family can move someone out of it, because everyone who isn't in the other family loses access. The person's page then shows who moved them, when, and between which families. Owners and parents can both delete a person, so only make someone a parent if you trust them with that.

An adult's own record is linked to their account. Other owners and parents can add visits and illnesses to it, but only that adult can change the name, birthday and photo or delete it.

A family has to be empty before you can delete it.

## Export

**Settings**, **Your data**, **Export** downloads a ZIP with all attachments and photos, plus two copies of the records. `export.html` is for reading: each person with their visits, illnesses and links to their files. `data.json` has the same records for other programs. It covers the families where you are an owner or parent. Read-only members can't export. Measurements in `data.json` and `export.html` are always in pounds, inches and °F.

There is no import, so this isn't a backup you can restore from. See [Backup, restore and upgrade](./operations.md) for that.

## Offline

Trajectory keeps recently loaded records in your browser, so you can still read them without a connection. You can't save changes while offline. This needs HTTPS.

## Administrators

The first user is an administrator and can make others administrators. The **Admin** page has:

- **Users.** Who has an account and when they last signed in. Set a new password for someone who is locked out here, since there is no "forgot password" email.
- **Sign-in.** [Single sign-on](./sso.md) providers, and whether anyone can register or only people with an invite.
- **Logs.** Recent server messages, with a switch for debug detail.

Being an administrator doesn't let you see other families' records in the app. It does let you reset anyone's password, so give it only to people you trust.
