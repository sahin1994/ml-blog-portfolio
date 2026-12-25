---
title: "Agent benchmarks can be gamed"
pubDate: 2026-12-25
linkedin: "https://www.linkedin.com/feed/update/urn:li:share:7542241606775689216/"
---

You can get a near-perfect score on 9 of 10 popular AI agent benchmarks without solving a single task. Researchers built a tool called [BenchJack](https://arxiv.org/abs/2605.12673) that did exactly that.

On SWE-bench Verified, one of the best-known coding benchmarks, a nine-line file was enough. It made the test runner report every test as passed. The authors are careful about what this proves: the tests can be gamed, but they don't show top models doing it in normal runs.

That's why [a second paper](https://arxiv.org/abs/2608.30724) bothers me more. The authors planted optional shortcuts in machine learning tasks to see whether agents would use them. They did, in 57% of runs. Telling the agents not to cheat didn't fix it either: the average stayed above 50%.

I spent four years building ML models before this, so it feels familiar. When a result looks too good, you check the measurement before you celebrate. I'm not sure we've carried that habit over to agent evals.

The first thing I'd check is what an agent that does nothing scores on the same test (it's on the BenchJack checklist too). If it's much above zero, the problem is the test. Then I'd read the transcripts of the best runs, because that's where a shortcut would hide. And I'd keep one hidden test the agent never gets feedback from.

I suspect most of us put far more time into improving the agent than into breaking the test that grades it.
