---
title: "Supply-chain risk agent"
area: "Supply chain"
description: "Ask what happens if a supplier has a problem, and get an answer you can trace back to the data."
diagram: graph
steps:
  - "Products, parts, suppliers and materials are linked in one knowledge graph."
  - "An LLM agent follows the links to answer a question. Its tools can read data but never change it."
  - "Every number and company name in the answer is checked against the data it found."
  - "The answer lists its sources, and the agent remembers past conversations."
tech: [Python, FastAPI, React, ArcadeDB, dbt]
pubDate: 2026-06-01
order: 1
---
