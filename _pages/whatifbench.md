---
layout: study
lang: en
permalink: /research/whatifbench/
slug_id: whatifbench
title: WhatIfBench · Zhengyi Liu
description: Evaluating counterfactual reasoning in open-ended language model answers. An interactive look at PRISM and agreement with human judgments.
model: WhatIfBench
lab: Zhejiang University · MetaMind Lab
dates: Feb – May 2026
subtitle: Counterfactual reasoning in open-ended answers
lede: If buses ran twice as often, how long would passengers wait? Suppose a model went on to claim that car traffic would also fall by half. What evidence connects those two claims?
diagram: Bus schedules, a causal graph audit and the correlation between PRISM and human judgments.
stages:
  - name: Intervention
    note: Assume buses run on time and passengers arrive uniformly at random. Cutting the headway from ten minutes to five reduces the expected wait from five minutes to two and a half. This example was written for the demo.
  - name: Edge checks
    note: The schedule explains the shorter wait. The dashed link lacks a mechanism for how many drivers would switch to buses. Halving traffic does not follow from the information given.
  - name: Human review
    note: Pearson correlations between PRISM and human ratings for the process, rubric and final scores. Ticks show agreement between humans. These are study results from Table 5, independent of the bus example.
---

## Evaluating an open question

A single change to a premise can lead to several plausible outcomes. We reviewed 611 candidate questions and refined them into 220 problems across STEM, the humanities and social sciences, and interdisciplinary settings. Each question needed a well-defined change and room for several lines of reasoning.

For the bus example, an answer might estimate how much time current riders save or consider whether drivers would change their commute. The second explanation needs additional assumptions about transfers, routes and crowding.

## How PRISM works

The **Process Metric (PM)** measures support for causal links. The evaluator represents each answer as a directed graph of events, states and mechanisms. It checks each causal edge for textual support, relation type, direction and local plausibility. The score is the fraction of edges that pass, or zero when there are no causal edges.

The **Rubric Metric (RM)** measures coverage of the question’s requirements. The evaluator uses fixed, question-specific criteria to score mechanisms, constraints and consequences. We average each metric over the benchmark, then give both equal weight. Keeping the two scores visible helps distinguish gaps in reasoning from incomplete answers.

## My contribution

I helped curate the questions and evaluate models. I was responsible for manual review and comparing automatic scores with human judgments. I checked how faithfully a graph represented the original answer before assessing a score. A reversed edge introduced by the parser can change the evaluation of an otherwise sound explanation.

GPT-5.5 scored highest among the six models tested, at 64.62 out of 100. The Pearson correlation between the final PRISM score and human ratings was 0.833, compared with 0.937 between human raters. These correlations describe overall agreement. Difficult individual cases still warrant reading the original answer. See [Tables 2 and 5](https://aclanthology.org/2026.findings-emnlp.807.pdf#page=6).
