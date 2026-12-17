# AIMLOCK – release rules (apply to every change)

The owner wants every tab and every language to stay up to date **automatically** with every upgrade.

## Before every new version
1. Run `tools/checks/check_all.sh` (copy of `/home/claude/work/checks/check_all.sh`). It must print `ALL CHECKS PASSED`.
   - LANG CHECK: every `{en:…,el:…}` text must also have `de, fr, es, zh` (`tools/i18n/scan.py`; translations table `tools/i18n/tr.py`, inserter `apply.py`).
   - RUNTIME CHECK: opens the game, finds texts that still mention machines the game no longer has (worked out from the game's own replacement tables), "auto reload", and English left on screen in other languages.
   - SYNTAX CHECK.
   Any FAIL blocks the release: fix it, run again.
2. When a feature, button, enemy or rule changes, update in the same version: training, HOW TO PLAY, Customize, briefings, mission texts, trailer captions, loading tips, story/logs, achievements – in all 6 languages (en, de, el, fr, es, zh; Greek capitals without accents).

## What already updates by itself
- HOW TO PLAY › CONTROLS: drawn from the real buttons (places measured in battle); new buttons appear by themselves.
- HOW TO PLAY › ENEMIES, briefing wave intel, mission texts: built from the machines that really come in the waves.
- Customize: every battle button is movable/resizable; new buttons join by themselves.
- Trailer "N KINDS OF THREAT": real number of machine kinds.
