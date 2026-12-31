---
title: User guide
---

# User guide

There are four main pages: **Home**, **Visits**, **Illness** and **Trends**. On a computer they are in the sidebar with each person below them. On a phone they are along the bottom, with **+** for a new visit.

## People

Each person has a page with their growth, visits, illnesses, vaccines and files. **Edit** changes their name, birthday, gender, birth measurements and notes.

- **Notes** show at the top of the page. Use them for allergies, conditions and long-term medicines, because those have no fields of their own.
- **Gender** is female or male, and percentiles go by it. The form starts on male, so check it.
- **Due date** is only shown. It doesn't change the percentiles.

## Visits

Press **Log a visit**, pick who it was for and what kind:

| Kind | What it records |
|---|---|
| Wellness | Height, weight, BMI, head size, percentiles, blood pressure, heart rate |
| Sick | Illness, symptoms, temperature, start and end dates |
| Injury | What happened, where on the body, treatment |
| Vision | Refraction for each eye, glasses or contacts ordered |
| Dental | Procedure, cavities, X-rays, fluoride, sealants |

You can add any of these sections to any visit, as well as **Vaccines** and **Prescriptions**. Every visit also takes a time, location, doctor, notes, tags and files. [Visit and illness fields](./user-guide/visits-and-illnesses.md) goes through all of them.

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
- Not every age has every percentile:

  | Measurement | Ages |
  |---|---|
  | Height, weight | Birth to the 20th birthday |
  | Head size | Birth to the 2nd birthday |
  | BMI | 2nd to the 20th birthday |

- BMI itself is worked out from height and weight from age 2, for adults too.
- From age 18 the visit form has no percentile fields, but the calculated numbers still show until 20.
- Percentiles go by birthday, even for a child born early. The doctor may adjust for that, so type in their number.
- A percentile can jump around the second birthday, because the charts change.

### Units

Pick **lb, in, °F** or **kg, cm, °C** under **Settings**, **Appearance**. It only changes what you see and type, so each person in a family can pick their own. Records are stored in pounds, inches and °F. In metric, type up to 0.1 cm, 0.01 kg or 0.1 °C. Until you pick, Trajectory goes by your browser's language and region.

## Illnesses

Press **Log an illness** on the Illness page. You can pick more than one illness from the list. For anything that isn't on it, pick **Other** and name it in the notes. Set the dates, highest temperature, symptoms and a [severity from 1 to 10](./user-guide/visits-and-illnesses.md#severity). Link it to a sick visit if there was one.

Leave **Ended** empty while someone is sick. They show as sick across the app until you press **Mark as recovered**.

The calendar shows each sick day of the year. With one person picked, the shade is how severe it was.

## Vaccines

Tick vaccines on a visit when they are given. If one isn't in the list, type it under **Another vaccine**. You can add the dose there too, such as `HPV 2nd dose`. The person's **Vaccines** tab lists each vaccine with every date it was given. You can upload scans of vaccine records on the same tab.

Trajectory doesn't know the vaccine schedule and doesn't tell you what is due.

## Files

Add JPEG, PNG, GIF, WebP or PDF files, up to 10 MB each, to a visit or as a vaccine record. A person's **Documents** tab shows all of theirs in one place. Press a file to open it. Its menu downloads, renames or deletes it.

HEIC, the format many phones use for photos, isn't accepted here. Save the photo as JPEG first. Photos of people can be HEIC, and are converted.

## Search

Search is in the header. On a computer, <kbd>Ctrl</kbd>+<kbd>K</kbd> or <kbd>⌘</kbd>+<kbd>K</kbd> opens it from any page, the arrow keys move through the results and <kbd>Enter</kbd> opens one. It looks through people, visits and illnesses, including notes, doctors, locations, tags, vaccines and medicines. A result has to contain every word you type. It shows the first 12, so add a word if yours isn't there. It doesn't read inside files.

## Families and roles

Each person belongs to one family. You can create more than one family, and you can be a member of several.

| Role | See records | Add and edit records | Invite and remove members | Rename or delete the family |
|---|---|---|---|---|
| Owner | Yes | Yes | Yes | Yes |
| Parent | Yes | Yes | Yes | No |
| Read only | Yes | No | No | No |

The person who creates a family is its owner. There is one owner, and it can't be handed to someone else, so let the person who will run it create it. An owner can't leave. They can only empty the family and delete it. If an owner's account is deleted, the parent who has been in the family longest becomes the owner. Owners and parents can switch other members between parent and read only.

Access is for the whole family. You can't hide one person from a member. If you need that, put them in a separate family. **Move to** in a person's menu moves them and their records.

Only the owner of a family can delete someone or move them out of it, except for an adult's own record. A move takes access away from everyone who isn't in the other family, so the person's page then shows who moved them, when, and between which families.

An adult's own record is linked to their account. Other owners and parents can add visits and illnesses to it, but only that adult can change the name, birthday and photo or delete it. Only they can move it to another family, and it goes with them if they leave or are removed.

**Add me** and **Add yourself** put the record in a family where the person is an owner or parent, so a partner who joined with an invite shows up next to everyone else. If they have more than one such family, they pick. Someone who can only view a family gets a new one of their own, called "My Family", which nobody else sees.

:::note[Added yourself before 0.2.3?]

Then your record may be in a separate "My Family". Open **Settings**, **Family**, press your name and choose **Move to** and the family you share.

:::

A family has to be empty before you can delete it.

## Export

**Settings**, **Your data**, **Export** downloads a ZIP with all attachments and photos, plus two copies of the records. `export.html` is for reading: each person with their visits, illnesses and links to their files. `data.json` has the same records for other programs. The app still calls the export a beta, so check that it has everything before you rely on it. It covers the families where you are an owner or parent. Read-only members can't export. Measurements in `data.json` and `export.html` are always in pounds, inches and °F.

There is no import, so this isn't a backup you can restore from. See [Backup, restore and upgrade](./operations.md) for that.

## Offline

Trajectory keeps recently loaded records in your browser, so you can still read them without a connection. Records stay for up to 7 days, and photos and files you opened for up to 30. You can't save changes while offline. This needs HTTPS.

## Administrators

The first user is an administrator and can make others administrators. There is always at least one. The **Admin** page has:

- **Users.** Who has an account and when they last signed in. **Add user** makes an account with a password you pick. Press a user to change their name, username or email, make them an administrator, set a new password, or disable or delete them. There is no "forgot password" email, so a new password is how someone who is locked out gets back in. It signs them out everywhere and ends a lock.
- **Sign-in.** [Single sign-on](./sso.md) providers, and whether anyone can register or only people with an invite.
- **Logs.** The newest server messages, with a filter and a switch for debug detail. The server keeps the last 2,000 until it restarts.

**Disabled** signs someone out, keeps them from signing in, and stops the invites they haven't used. Everything else stays, and you can turn it off again. [Deleting a user](./faq.md#how-do-i-delete-a-user) removes records too.

A user you add starts without a family. To let someone into yours, send an [invite link](./user-guide/first-time-setup.md#let-others-in).

Being an administrator doesn't let you see other families' records in the app, only how many there are. It does let you reset anyone's password, so give it only to people you trust.
