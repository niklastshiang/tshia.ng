# Agent skills

Unmodified copy of the `skills/` directory of
[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), version 0.6.21, commit
`702dac3bb2282d8c88c003acb15070e21331cd08`. MIT licence, see [`LICENSE`](LICENSE).

The files are copied instead of installed as a plugin because Claude Code cloud sessions do not
add plugin marketplaces that a repository lists in its settings, but do load `.claude/skills/`.

Do not edit the skills here. To update, review the upstream changes since the commit above, then
replace the folders and change version and commit in this file:

```console
git clone https://github.com/addyosmani/agent-skills /tmp/agent-skills
git -C /tmp/agent-skills diff 702dac3bb2282d8c88c003acb15070e21331cd08 -- skills
rm -rf .claude/skills/*/
cp -r /tmp/agent-skills/skills/* .claude/skills/
cp /tmp/agent-skills/LICENSE .claude/skills/LICENSE
```
