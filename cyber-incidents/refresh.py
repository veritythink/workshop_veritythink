#!/usr/bin/env python3
"""Rebuild data.js for workshop.veritythink.com/cyber-incidents/ (monthly, on the 1st).

Usage: python3 refresh.py [OUTPUT_PATH]    (standard library only)
Then: compare with the live data.js, check the page at phone and desktop widths, commit data.js.
index.html only changes for design changes, which need the owner's review first.

By hand before each run: US breach figures come from Identity Theft Resource Center reports
(https://www.idtheftcenter.org/), which have no data feed. Update ITRC_* below when a new
quarterly or annual report is out, and commit this file too.
The script stops with an error rather than writing partial data if any source fails.
"""
import collections, datetime, gzip, json, re, sys, urllib.error, urllib.request

# --- ITRC, hand-entered ---
ITRC_ANNUAL = {2022: 1798, 2023: 3202, 2024: 3152, 2025: 3321}
ITRC_QUARTERS = {2026: [774, 1029, 1266]}   # Q1 = first half 1,803 less Q2 1,029
ITRC_SAY = ('3,064 breaches in the first nine months of 2026, close to the 3,321 record for all of 2025. '
            'July to September alone had 1,266, against 830 a year earlier.')
ITRC_TILE_PERIOD = 'Jul to Sep 2026'
ITRC_THROUGH = '30 September 2026'
# --------------------------

MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'workshop-cyber-page/1.0 (monthly, non-commercial)'})
    with urllib.request.urlopen(req, timeout=180) as r:
        return r.read()

def nvd_counts(last_year):
    c = collections.Counter(); dec = json.JSONDecoder()
    for year in range(2015, last_year + 1):
        url = f'https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-{year}.json.gz'
        req = urllib.request.Request(url, headers={'User-Agent': 'workshop-cyber-page/1.0'})
        try: resp = urllib.request.urlopen(req, timeout=180)
        except urllib.error.HTTPError as e:
            if e.code == 404 and year == last_year and datetime.date.today().month == 1: continue  # new year's feed not out yet
            raise
        with resp as r, gzip.open(r, 'rt', encoding='utf-8') as f:
            buf = ''; started = False
            while True:
                chunk = f.read(1 << 20); buf += chunk
                if not started:
                    i = buf.find('"vulnerabilities"')
                    if i < 0: continue
                    buf = buf[buf.index('[', i) + 1:]; started = True
                pos = 0
                while True:
                    start = buf.find('{', pos)
                    if start < 0: break
                    try: obj, pos = dec.raw_decode(buf, start)
                    except ValueError: break
                    cve = obj['cve']
                    if cve.get('vulnStatus') != 'Rejected': c[cve['published'][:7]] += 1
                buf = buf[pos:]
                if not chunk: break
    return c

def main(out):
    today = datetime.date.today()
    last_full = today.replace(day=1) - datetime.timedelta(days=1)
    lf = f'{last_full.year}-{last_full.month:02d}'
    lf_name = f'{MONTHS[last_full.month-1]} {last_full.year}'
    lf_short = f'{MONTHS[last_full.month-1][:3]} {last_full.year}'

    nvd = nvd_counts(today.year)
    kev = collections.Counter(v['dateAdded'][:7] for v in json.loads(get('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'))['vulnerabilities'])
    stats = get('https://www.ransomware.live/stats').decode()
    rw = json.loads(re.search(r'const monthlyData\s*=\s*(\{.*?\});', stats).group(1))
    active = json.loads(re.search(r'activeGroupsData\s*=.*?\((\{.*?\})\)', stats).group(1))
    ledger = json.loads(get('https://hackingincidents.ai/incidents.json'))
    inc = ledger['incidents']
    ai = collections.Counter(x['date'][:7] for x in inc)
    page = re.sub(r'<[^>]+>', ' ', get('https://hackingincidents.ai/data/').decode())
    sweep = datetime.date.fromisoformat(re.search(r'Last sweep\s+(\d{4}-\d{2}-\d{2})', page).group(1))

    br = {}
    for y, t in ITRC_ANNUAL.items():
        for m in range(1, 13): br[f'{y}-{m:02d}'] = t / 12
    for y, qs in ITRC_QUARTERS.items():
        if y in ITRC_ANNUAL: continue
        for q, t in enumerate(qs):
            for m in range(q*3+1, q*3+4): br[f'{y}-{m:02d}'] = t / 3

    end = lf   # only complete months are ever shown
    months = []
    y, m = 2022, 1
    while f'{y}-{m:02d}' <= end:
        months.append(f'{y}-{m:02d}'); m += 1
        if m == 13: y, m = y+1, 1

    def rv(k):
        row = rw.get(k[:4]); i = int(k[5:]) - 1
        return row[i] if row and i < len(row) else None
    d = {'months': months,
         'vuln': [nvd.get(k, 0) for k in months],
         'kev': [kev.get(k, 0) if k >= '2023' else None for k in months],
         'ransom': [rv(k) for k in months],
         'breach': [round(br[k]) if k in br else None for k in months],
         'ai': [ai.get(k, 0) if k >= '2023' else None for k in months]}
    keys = ['vuln', 'kev', 'ransom', 'breach', 'ai']
    d['base'] = {k: sum(v for mm, v in zip(months, d[k]) if mm[:4] == '2025') / 12 for k in keys}
    i = months.index(lf)
    val = {k: d[k][i] for k in keys}
    for k in ['vuln', 'kev', 'ransom', 'ai']:
        if not val[k] or len([v for v in d[k] if v]) < 20:
            sys.exit(f'Source check failed for {k}: no usable figure for {lf}')
    r = {k: val[k] / d['base'][k] for k in ['vuln', 'kev', 'ransom', 'ai']}
    br_vals = [v for v in d['breach'] if v is not None]
    br_ratio = br_vals[-1] / d['base']['breach']

    def x(v): return f'{v:.1f}\u00d7'
    def n(v): return f'{round(v):,}'
    def about(v): return n(round(v, -2) if v >= 1000 else (round(v, -1) if v >= 100 else v))

    peak3 = sorted(d['ai'][i-2:i+1])
    d['tiles'] = [x(r['vuln']), x(r['ai']), x(r['ransom']), x(br_ratio)]
    d['tileText'] = [f'Published in {lf_short}, against a typical 2025 month',
                     f'Reported for {lf_short}, against a typical 2025 month',
                     f'{lf_short}, against a typical 2025 month',
                     f'{ITRC_TILE_PERIOD}, against the 2025 average']
    d['say'] = {
        'all': f'Compared with a typical month in 2025, {lf_name} ran at {x(r["vuln"])} for published software flaws and {x(r["ai"])} for AI-driven attacks. Exploited flaws ran at {x(r["kev"])} and ransomware claims at {x(r["ransom"])}.',
        'vuln': f'About {about(d["base"]["vuln"])} a month in 2025. {n(val["vuln"])} in {lf_name}. The climb starts in spring 2026, before ARTEX appeared.',
        'breach': ITRC_SAY,
        'ransom': f'About {about(d["base"]["ransom"])} a month in 2025. {n(val["ransom"])} in {lf_name}.',
        'kev': f'About {about(d["base"]["kev"])} a month in 2025. {n(val["kev"])} in {lf_name}.',
        'ai': f'About {about(d["base"]["ai"])} a month in 2025. Between {peak3[0]} and {peak3[-1]} a month over the three months to {lf_name}.'}
    suspected = sum(1 for z in inc if z.get('confidence') == 'SUSPECTED')
    d['text'] = {
        'ledger': f'A small, hand-built ledger of {n(len(inc))} cases, {n(suspected)} of them only suspected AI use. Recent cases are probably easier to find than old ones. Its last full source sweep was {sweep.day} {MONTHS[sweep.month-1]} {sweep.year}, so late figures will move.',
        'groups': f'The number of groups being tracked has also grown, from {active["2023"]} active in 2023 to {active[max(active)]} in {max(active)}.',
        'breachSub': f'Identity Theft Resource Center. Yearly averages for {min(ITRC_ANNUAL)} to {max(ITRC_ANNUAL)}, then quarterly, to {ITRC_THROUGH}.'}
    nxt = (today.replace(day=28) + datetime.timedelta(days=4)).replace(day=1)
    d['updated'] = f'{today.day} {MONTHS[today.month-1]} {today.year}'
    d['next'] = f'{nxt.day} {MONTHS[nxt.month-1]} {nxt.year}'
    open(out, 'w', encoding='utf-8').write('window.CYBER_DATA=' + json.dumps(d, separators=(',', ':'), ensure_ascii=True) + ';\n')
    print(json.dumps({k: d[k] for k in ['updated', 'next', 'tiles', 'say', 'text']}, indent=1))

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'data.js')
