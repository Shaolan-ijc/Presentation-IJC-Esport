# Source

Skill `frontend-slides`, installé depuis ECC (Everything Claude Code).

- Upstream : https://github.com/affaan-m/ECC — `skills/frontend-slides/`
- Référencé sur SkillHub : https://www.skillhub.club/skills/affaan-m-ecc-frontend-slides
- Commit installé : `e4e4163101f162881e628f300a9ca4e6a940bcea`
- Date d'installation : 2026-07-31

Pour mettre à jour :

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/affaan-m/ECC.git /tmp/ECC
cd /tmp/ECC && git sparse-checkout set skills/frontend-slides
rsync -a --delete --exclude SOURCE.md /tmp/ECC/skills/frontend-slides/ <repo>/.claude/skills/frontend-slides/
```
