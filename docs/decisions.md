# Decisions

Short, newest last. Change one only with a new line that says why.

| # | Date | Decision | Because |
| --- | --- | --- | --- |
| 1 | 2027-01-01 | The list is YAML in `data/`; the pages are made from it | one source for the README, the CLI, `llms.txt` and a website; a weekly job can update results without touching words |
| 2 | 2027-01-01 | Every package is installed and run each week | other lists die slowly because nobody notices. First find: MSW 3 does not catch `fetch` on Bun |
| 3 | 2027-01-01 | Stars are not shown and do not count | they measure age and fame. Our own newest projects have few, so we say it openly here |
| 4 | 2027-01-01 | Our projects are in the list, marked ◆, at most 5, never first | hiding that they are ours would be dishonest, leaving them out would be odd |
| 5 | 2027-01-01 | The job that runs packages cannot write; the job that writes trusts only known keys and shapes | a listed package could be taken over |
| 6 | 2027-01-01 | No runtime dependencies, and the repo uses `bun lint`, `bun fmt` and `bun check` on itself | we tell others to do this |
| 7 | 2027-01-01 | `since` names the first of 1.0.0, 1.1.0, 1.2.0, 1.3.0, 1.4.0, 1.5.0 that has the feature | tried in the official images; a patch release may have had it earlier |
| 8 | 2027-01-01 | `awesome-lint` is not part of the gate | it wants the contents first and padded tables. Our first screen is the table of built-ins, because that is what people need before a list |
