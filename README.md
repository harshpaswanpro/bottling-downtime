# 1,130 lost minutes

A soda line lost 1,130 minutes in five days, for eleven reasons. You can fix three. Which ones?

**Short answer: machine failure, missing material and machine adjustment. They took 638 of the 1,130 minutes. Cutting them by half would lift running time from 64.5% to 71.7%.**

**[▶ Choose three stops](https://harshpaswanpro.github.io/bottling-downtime/)** · **[Open the notebook](bottling_downtime_analysis.ipynb)** · **[See all my projects](https://harshpaswanpro.github.io/)**

[![A soda plant with red machines and a belt full of bottles](assets/plant.jpg)](https://harshpaswanpro.github.io/bottling-downtime/)

You see how many batches each cause hit, but not how long it took. Send your engineer to three of them, then see the minutes.

## What I found

| Cause | Minutes lost | Batches hit | Minutes each time |
|---|---|---|---|
| Machine failure | 236 | 10 | 24 |
| Inventory shortage | 205 | 8 | 26 |
| Machine adjustment | 197 | 8 | 25 |
| **Batch change** | **160** | **5** | **32** |
| Batch coding error | 115 | 5 | 23 |
| Six smaller causes | 217 | | |

- **The line ran 64.5% of the time.** 31 batches should take 2,050 minutes and took 3,180.
- **Count minutes, not stops.** A batch change is rare, but it costs the most each time.
- **Do not blame the person.** The file marks 583 minutes (52%) as operator error, but all four operators lose about the same share, 33% to 39%.
- **There is no single villain.** It takes five causes to reach 81% of the lost time.

## How it is built

| Path | What it does |
|---|---|
| `downtime_analysis.py`, `bottling_downtime_analysis.ipynb` | Cleans the four files, joins them, checks the totals, draws the charts |
| `data/raw`, `data/processed` | The public files, and the clean tables |
| `bottling_downtime_dashboard.pbix` | Power BI dashboard with DAX measures |
| `web/` | The 3D plant, written with three.js. All shapes are made in code |

```
pip install -r requirements.txt
python downtime_analysis.py
npm install && npm run build
```

## Be careful

- 31 batches over five days is a small sample. It shows what to look at first, not what you will gain.
- "Cut by half" is my assumption, and it treats all causes as equally hard to fix.
- The file has no speed losses or bad bottles, so this is availability and not full OEE.
- Seven batches have stops but no start or end time. I left them out.
- It is a public practice dataset from Kaggle, not a real plant.

By Harsh Paswan.
