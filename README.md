# Duty pharmacy schedules

Schedules of on-duty pharmacies for a few areas of Greece, read by a small family app. They are updated automatically and can be late or wrong. **Always call the pharmacy first.** In an emergency call 166 or 112.

- `areas.json`: Rethymno, Messinia, Arcadia, Lesvos and Lemnos, Agrinio. Each row: date | place | address | name | phones | hours. An end time that is not later than the start means the next day. When the source gives no hours the last field is `day`, `night`, `both` or `duty`.
- `dodecanese.json`: Rhodes, Kos, Karpathos, Symi. `days` lists the ids on duty: no suffix is day and night, `:d` day only, `:n` night only.
- `check.mjs`: run `node check.mjs` before every change.

A duty day runs from 08:00 to 08:00 the next day, Greek time.

## Sources
Pharmacists' associations of the [Dodecanese](https://www.fs12.gr/), [Messinia](https://www.fsmessinias.gr/), [Arcadia](https://fsarcadias.gr/), [Lesvos](https://www.fsl.gr/) and [Trichonida](https://fstrixonidos.gr/), and the [Municipality of Rethymno](https://www.rethymno.gr/). This is not an official copy and has no connection with them. If you represent one of them and want something changed or removed, please open an issue.
