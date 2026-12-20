# Playbook — Perf issue

For a measured slowness or a performance requirement. No optimizing without a baseline.

1. **Measure first.** Capture a baseline on the real path a user waits on, with realistic data sizes and concurrency. Write down the claim you expect to make ("p50 X ms → Y ms on N rows"). Use a profile taken in a separate run, not the timed run.
2. **Name the limiter.** Find the resource or code path that bounds the number (CPU, I/O wait, query plan, serialization, network, render). "Why not double?" must have an answer from a profile or counters, not a guess from reading code.
3. **One change at a time.** Make the change that moves the limiter. Do not mix in unrelated cleanup.
4. **Measure again, correctly.** Run each side at least 3–5 times, alternating A/B, and report median and range. Validate the number with the `benchmark-checklist` skill (limiter, tuning, limits, errors, repeatability, end-to-end relevance, did the work happen) and `principles/explain-the-number.md`.
5. **No regression elsewhere.** Run the full stack checks and `verify-<app>` for the touched flow. Check error counts and output correctness, not only speed.
6. **Report.** In `output/build-report.md`: baseline, limiter, change, after numbers with run count/range, end-to-end share, and the evidence file. If the result is inconclusive or within noise, say so — do not claim a win.
