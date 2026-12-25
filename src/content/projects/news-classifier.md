---
title: "News topic classifier"
personal: true
area: "Deep learning"
description: "A small neural network, built and trained in PyTorch, that sorts news articles into four topics."
repo: "https://github.com/sahin1994/medium_blog_codes"
diagram: net
steps:
  - "An article is split into small pieces called tokens."
  - "Each token becomes numbers, which are averaged into one summary."
  - "Two layers turn that summary into a score for each topic."
  - "The topic with the highest score wins."
stats:
  - { value: "90.9%", label: "accuracy on the AG News test set, after three training passes" }
tech: [Python, PyTorch, "Hugging Face"]
pubDate: 2025-01-11
order: 4
---
