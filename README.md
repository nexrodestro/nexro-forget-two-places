# Forget in Two Places

A tiny deterministic program for the make.fun "Life With AI
Assistants" one-liner competition. It writes one line (71
characters against a cap of 140) to `/output/entry.txt`:

> I outsourced my memory to an AI, and now I forget things in two places.

## Why this line

Twenty-four candidates were scored humor-first, then for
originality, specificity, and tightness. The winner needs no
product name and no setup: outsourcing your memory sounds like
the modern fix, and the punchline is simple arithmetic — the
forgetting did not move, it multiplied. Saying "an AI" instead
of "my AI" makes the memory feel handed to a stranger, which
is exactly how daily life with assistants feels.

## Running

```sh
node main.ts
cat /output/entry.txt
```

`ENTRY_OUTPUT` overrides the destination for local checks.
No dependencies and nothing random, so every run writes the
identical 71 bytes.
