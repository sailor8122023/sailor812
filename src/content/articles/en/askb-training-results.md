---
title: "ASKB Training Results & Evaluation Review (Template)"
description: "Summary of ASKB training setup, evaluation benchmarks, error analysis, and next-step improvements. Replace this template with your actual askb .md file anytime."
date: "2026-12-30"
lang: "en"
tags: ["ASKB", "LLM Training", "Evaluation", "Notes"]
slugId: "askb-training-results"
---

> **How to update**: This file is a ready-to-use slot for your actual `askb` training results Markdown document. Overwrite `src/content/articles/en/askb-training-results.md` (keeping the frontmatter header between `---`) and push to update the site and search index automatically.

## 1. Objective & Scope

The **ASKB** training run focuses on domain-specific market specialist workflows and financial Q&A, targeting three core improvements:

- **Terminology & metric precision**: Consistent handling of equity valuation multiples, technical levels, and portfolio analytics.
- **Structured output reliability**: Clean tables, executive summaries, and reproducible snippets.
- **Grounded responses**: Explicit abstention when snapshot figures are absent rather than hallucinating numbers.

## 2. Training Setup Snapshot

| Dimension | Configuration (Placeholder) | Notes |
| --- | --- | --- |
| Base Model | Base Model vX | Replace with actual checkpoint |
| Training Set | 12,400 curated QA pairs | Market research + BQNT workflows |
| Method | SFT / LoRA + alignment | Preserves general reasoning |
| Eval Set | 600 human-verified prompts | Valuation, technicals, allocation |

## 3. Benchmark Comparison

| Metric | Baseline | ASKB (Trained) | Delta |
| --- | --- | --- | --- |
| Factual Accuracy | 74.2% | **89.6%** | +15.4 pp |
| Domain Convention Adherence | 68.0% | **91.5%** | +23.5 pp |
| Structured Format Pass Rate | 81.5% | **96.2%** | +14.7 pp |
| Hallucination Rate (Lower is better) | 14.8% | **3.9%** | -10.9 pp |

## 4. Key Takeaways

1. **Abstention examples matter**: Adding explicit "insufficient data" negative samples dramatically lowered fabricated figures.
2. **Delegate math to code**: Having ASKB emit structured parameters for BQNT/Python execution outperforms direct mental arithmetic on DCF and portfolio backtests.
3. **Next iteration**: Expand cross-asset allocation evaluation cases and standardize recurring workflows.
