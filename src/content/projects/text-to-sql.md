---
title: "Questions to SQL"
area: "Data and analytics"
description: "Ask a database a question in plain English. The system finds the right tables, writes the query and runs it."
diagram: sql
steps:
  - "A question comes in, written in plain English."
  - "A fine-tuned search model picks the five most likely tables."
  - "An LLM writes the SQL query using those tables."
  - "In testing, the query runs and its result is compared with a reference result."
stats:
  - { value: "98%", label: "of the needed tables were in the top five, on validation data" }
  - { value: "196 of 197", label: "test queries ran" }
  - { value: "85%", label: "exactly matched the LLM-generated reference results" }
tech: [Python, BGE, "Llama 3.3 70B", SQL]
pubDate: 2026-06-01
order: 2
---
