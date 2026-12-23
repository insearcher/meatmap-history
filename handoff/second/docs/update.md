---
id: "update"
role: "question"
by: "Handover editor"
origin: "reconstructed"
textKind: "summary"
short: "Authorize an update?"
links: [{"from":"handover","rel":"raises","why":"Acceptance leaves authority for any change unresolved."},{"from":"installation","rel":"raises","why":"The installation lacked the merged rule and the team could only inspect it."},{"from":"team-checks","rel":"guides","why":"The walkthrough calls for a scope decision and a later check in a fresh session."}]
openQuestions: [{"id":"authority","question":"Did anyone later authorize an installation update?","reason":"No supplied decision identifies the installations, timing or authorized operator."},{"id":"run","question":"Did agents use the new instructions in a subsequent run?","reason":"No fresh-session or run result is supplied."}]
---
# Should the installation be updated?

**Proposed next step.** Look for a later order. If none is available, explain the discrepancy to the person responsible. Ask which installations to cover, when and who may act. Leave the instructions untouched pending an explicit decision.

After an authorized update, compare the installed rule against the approved change. Start a fresh session on each authorized target and record which instructions it actually loads. If the addition is absent or the loaded version cannot be established, leave that target open. Keep the order, installed comparison and session result separate. Loading a rule alone cannot establish that an agent followed it in a run.

Basis — `packet.md`, lines 16, 21 and 25, and `team-checks.md`, lines 15–18. This is an editorial proposal. No assignment or outcome is recorded.
