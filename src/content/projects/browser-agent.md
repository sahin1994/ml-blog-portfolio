---
title: "Self-repairing browser agent"
personal: true
area: "Automation"
description: "Repeats browser tasks without an LLM, and asks one for help only when a page changes."
diagram: browser
steps:
  - "A browser task is recorded as a list of steps."
  - "It replays with no LLM calls."
  - "The page changes, so one step breaks."
  - "The LLM repairs only that step, and the replay works again."
stats:
  - { value: "10 of 10", label: "replays passed on a local test site after a one-call repair" }
  - { value: "217", label: "offline tests" }
tech: [Python, Playwright, AWS Bedrock]
pubDate: 2026-06-01
order: 1
---
