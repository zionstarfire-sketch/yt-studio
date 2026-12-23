#!/usr/bin/env python3
"""Tracked web-app links for every video: writes videos/<folder>/promo-links.md.

    python3 tools/promo/links.py            # all videos (build programme + videos 1-3)
    python3 tools/promo/links.py phys-01-10-18-water-osmosis

Reads the site address from plans/promo.json. Each link opens the video's lesson page in the app
(video, mnemonic sheet, practice quiz) with utm tags, so /stats shows which video and which spot
(description, pinned comment, end screen, Shorts) brought each first visit.

hooks-and-captions.md keeps {{APP_LINK:description}} / {{APP_LINK:pinned}} placeholders; promo-links.md
holds the same description and pinned comment with the links filled in, ready to copy into YouTube.
"""
import json, re, sys
from pathlib import Path
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parents[2]
VIDEOS_1_3 = ['phys-01-01-03-foundations', 'phys-01-04-05-cell-and-membrane', 'phys-01-06-07-transport-1-diffusion']
SPOTS = [
    ('description', 'description', 'Description (clickable)'),
    ('pinned', 'pinned_comment', 'Pinned comment (clickable)'),
    ('end_screen', 'end_screen', 'End screen link element (only once the channel is in the YouTube Partner Programme and the site is your "associated website"); otherwise say "link in the description"'),
    ('shorts', 'shorts', 'Shorts: links in Shorts descriptions and comments are not clickable, so use this in the channel bio / community posts that promote the Short; the Short itself links the long video with "Related video"'),
]
PLACEHOLDER = re.compile(r'\{\{APP_LINK:(\w+)\}\}')


def programme_folders():
    text = (ROOT / 'plans/build-programme.md').read_text()
    return re.findall(r'^\|\s*\d+\s*\|\s*([a-z0-9-]+)\s*\|', text, re.M)


def link(site, folder, medium):
    q = urlencode({'utm_source': 'youtube', 'utm_medium': medium, 'utm_campaign': folder})
    return f'{site}/lesson/{folder}/?{q}'


def section(md, heading):
    """The quoted (> ) lines under '## <heading>' up to the first non-quote, non-blank line."""
    m = re.search(rf'^## {heading}[^\n]*\n', md, re.M)
    if not m:
        return ''
    out = []
    for line in md[m.end():].splitlines():
        if line.startswith('>'):
            out.append(line[1:].lstrip(' ') if line.strip() != '>' else '')
        elif line.strip() == '' and not out:
            continue
        else:
            break
    return '\n'.join(out).strip()


def main():
    cfg = json.loads((ROOT / 'plans/promo.json').read_text())
    site = cfg.get('site', 'https://YOUR-DOMAIN').rstrip('/')
    folders = sys.argv[1:] or [f for f in VIDEOS_1_3 + programme_folders() if (ROOT / 'videos' / f / 'upload.md').exists()]
    if 'YOUR-DOMAIN' in site:
        print('! plans/promo.json still has the placeholder domain: links are written with YOUR-DOMAIN.\n')
    for f in folders:
        d = ROOT / 'videos' / f
        links = {key: link(site, f, medium) for key, medium, _ in SPOTS}
        hc = (d / 'hooks-and-captions.md').read_text() if (d / 'hooks-and-captions.md').exists() else ''
        fill = lambda s: PLACEHOLDER.sub(lambda m: links.get(m.group(1), m.group(0)), s)
        desc, pinned = fill(section(hc, 'Description')), fill(section(hc, 'Pinned comment'))
        lines = [f'# Tracked app links: {f}', '',
                 f'Made by `python3 tools/promo/links.py` from `plans/promo.json` (site: {site}). Re-run after changing the domain.',
                 'Every link opens this video\'s lesson page in the web app (video, free mnemonic sheet, practice quiz). '
                 'The utm tags only say which video and which spot the visit came from; see `/stats/?key=…`.', '',
                 '| Where | Link |', '|---|---|']
        lines += [f'| {label} | {links[key]} |' for key, _, label in SPOTS]
        lines += ['', 'Line to use anywhere: **Free practice questions + mnemonic sheet for this video: ' + links['description'] + '**', '']
        if desc:
            lines += ['## Description, ready to paste', '', '```', desc, '```', '']
        if pinned:
            lines += ['## Pinned comment, ready to paste', '', '```', pinned, '```', '']
        (d / 'promo-links.md').write_text('\n'.join(lines))
        print(f'{f}\n  description: {links["description"]}')
    print(f'\nWrote promo-links.md for {len(folders)} videos.')


if __name__ == '__main__':
    main()
