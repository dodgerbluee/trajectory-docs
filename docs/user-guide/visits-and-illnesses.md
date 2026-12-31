---
title: Visit and illness fields
---

# Visit and illness fields

What each form asks for, and what Trajectory does with it. The [user guide](../user-guide.md) covers the rest.

## Every visit

| Field | Notes |
|---|---|
| Date | The only field that every visit needs. It can't be before the person was born. A future date makes it an appointment. |
| Time | Without one, the visit lasts all day in a calendar. With one, it lasts an hour. |
| Location, Doctor | Suggests the ones from that person's earlier visits. |
| Title | Wellness visits only, such as `9 year checkup`. The others are named after the illness, injury or procedure. |
| Notes | Free text. |
| Tags | Your own words. Type one and press Enter. You can search for them. |
| Attachments | See [Files](../user-guide.md#files). |

Each kind of visit opens with its own section. **Add to this visit** adds any of the others, for example a vaccine at a sick visit. If you turn a section off and save, what was in it is deleted.

A future visit only asks for the fields above, without attachments. **Add results now** opens the rest.

If two people edit the same visit at once, the last one to save wins.

## Measurements (wellness)

| Field | Notes |
|---|---|
| Height, Weight | In your [units](../user-guide.md#units). With pounds, there is a separate field for ounces. |
| BMI | Leave it empty from age 2, and it is worked out from height and weight. |
| Head size | |
| Percentiles | Leave them empty to have them calculated. See [Percentiles](../user-guide.md#percentiles). |
| Blood pressure | Free text, such as `100/65`. |
| Heart rate | From 40 to 250. |

Height, weight, BMI and head size are drawn on charts. Blood pressure and heart rate are only shown on the visit.

For someone who is 18 or older on the day of the visit, the form leaves out ounces, head size and percentiles.

## Illness (sick)

| Field | Notes |
|---|---|
| Illness | At least one, once the visit has happened. |
| Started, Ended | The illness can't start after the visit. |
| Temperature | From 95 to 110 °F (35 to 43.3 °C). |
| Symptoms | Free text. |
| Severity | From 1 to 10. Optional. Only asked when you add the visit to the illness list. |

The illnesses are strep throat, flu, cold, ear infection, stomach bug, COVID, RSV, croup, pink eye, and hand, foot and mouth. For anything else pick **Other** and put the name in the notes. You can't add your own to the list.

**Add to the illness list** is ticked unless the person is already down as sick. It makes one entry in the illness list with the same details, even if you picked several illnesses. After that the two are separate. If you change one, change the other too.

## Injury

What happened, where on the body, and the treatment. Only the first is needed.

## Vision

- Sphere, cylinder and axis for the right and left eye.
- Vision notes. Put anything without its own field here, such as 20/20.
- Whether glasses or contacts were ordered.

## Dental

- Procedure: checkup, cleaning, filling, extraction, X-ray, fluoride, sealant, orthodontic, emergency or other. A cleaning can be routine, deep or polish.
- Cavities found and filled.
- Whether there were X-rays, fluoride or sealants.

## Vaccines

Tick the ones that were given: DTaP, Tdap, Hib, IPV, pneumococcal, rotavirus, RSV, MMR, varicella, hepatitis A, hepatitis B, HPV, influenza, COVID-19, meningococcal, meningococcal B or shingles. Type any other under **Another vaccine**.

There are no fields for the lot number or the maker. Use the notes, or attach the record.

## Prescriptions

Medicine, dose and how long to take it are all needed. Instructions are optional. You can add several.

Prescriptions belong to the visit. There is no list of what someone takes now, so keep long-term medicines in the [person's notes](../user-guide.md#people).

## The illness list

**Log an illness** has the same fields as a sick visit, plus notes and a link to a sick visit.

### Severity

| Number | Meaning | Shade on the calendar |
|---|---|---|
| 1 | Barely noticeable | Mild |
| 2 | Mild | Mild |
| 3 | Slightly uncomfortable | Mild |
| 4 | Uncomfortable | Moderate |
| 5 | Moderate | Moderate |
| 6 | Noticeable pain | Moderate |
| 7 | Significant pain | Severe |
| 8 | Severe | Severe |
| 9 | Very severe | Severe |
| 10 | Extreme | Severe |

Press the number again to clear it. An illness without a number gets the lightest shade.

### How days are counted

The first and the last day both count, so an illness from Monday to Wednesday is three days. An illness with no end date counts up to today. Two illnesses on the same day are one sick day for that person.

With everyone on the calendar, the shade is how many people were sick: one, two, or three and more. With one person, it is the severity.

## Deleting

Deleting a visit deletes its attachments and its change history. An illness that was linked to it stays. None of it can be undone, except from a [backup](../operations.md).
