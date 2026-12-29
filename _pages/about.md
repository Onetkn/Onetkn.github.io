---
layout: profile
permalink: /
redirect_from:
  - /about/
  - /about.html
lang: en
title: Zhengyi Liu · 刘郑一
description: Zhengyi Liu, undergraduate at BUPT currently exploring large language models and AI agents. Interests include AGI, recursive self-improvement and brain–computer interfaces.
labs:
  - model: WhatIfBench
    slug: whatifbench
    when: Feb – May 2026
    topic: Counterfactual reasoning in language models
    context: Zhejiang University · MetaMind Lab · Research intern
    detail: How far can a model trace the consequences of changing one premise? We refined 611 candidate questions into 220 open-ended problems. I checked the causal links extracted from model answers against the original text and measured how closely the automatic scores agreed with human judgments.
  - model: CRCC
    slug: crcc
    when: Jul 2025 – Feb 2026
    topic: EEG representation learning across recording sites
    context: Tsinghua University · Tsinghua Laboratory of Brain and Intelligence · Research intern
    detail: Can an EEG model work at a new hospital without fine-tuning? I compared CRCC with LaBraM, EEGPT and other baselines on data from 827 participants across seven sites. I also examined which channels and frequency bands influenced predictions at each site.
  - model: Metric-BolT
    slug: metric-bolt
    when: Sep 2024 – Aug 2025
    topic: Functional fingerprinting of the developing brain
    context: BUPT · Center for Artificial Intelligence in Medical Imaging · Research intern
    detail: Which traits of a child’s brain remain recognizable years later? I trained and tuned Metric-BolT and compared it with other methods on resting-state fMRI data from the ABCD study. We tested whether a scan from one visit could identify the same person among hundreds of follow-up scans.
projects:
  - model: WorkBench
    slug: workbench
    when: Dec 2026 – Present
    topic: Training data and verifiable tasks for office agents
    context: Multi-turn tool use · Trajectory repair · Qwen3-1.7B
    detail: I extended the open-source WorkBench environment with a common interface for 15 tools and built 243 replayable task environments. My repair system keeps the valid steps before an agent’s first mistake, replays the rest and checks both the database and irreversible actions such as sent emails. Of 480 failed runs, 274 passed verification after repair.
  - model: Fail2Learn
    slug: fail2learn
    when: Oct – Dec 2026
    topic: Learning from execution traces in code models
    context: Reinforcement learning · GRPO · Qwen2.5-Coder-7B
    detail: A model can get the final answer wrong even when several steps are right. I rewarded individual changes in variable values using real execution traces. Across 1,200 pairs of programs differing by a single comparison operator, mean paired accuracy rose from 6.50% with final-answer rewards to 13.67%, close to 13.64% with continued supervised fine-tuning.
school:
  - when: Incoming 2027
    crest: hkustgz
    name: The Hong Kong University of Science and Technology (Guangzhou)
    detail: Red Bird MPhil Program, Artificial Intelligence
  - when: 2023 – 2027 · Graduate recommendation rank 1/25
    crest: bupt
    name: Beijing University of Posts and Telecommunications
    detail: Undergraduate in Intelligent Medical Engineering
awards:
  - when: Nov 2026
    name: Challenge Cup · China Youth Science and Technology Innovation Competition, Open Challenge Track
    detail: Grand Prize, 2nd nationwide · Team captain
  - when: Aug 2026
    name: China Robot and Artificial Intelligence Competition
    detail: National First Prize · Team captain
  - when: Multiple years
    name: First-Class Academic Scholarship
    detail: Beijing University of Posts and Telecommunications
---

I’m an undergraduate at BUPT, currently exploring **large language models and AI agents**. I’m curious about paths to artificial general intelligence (AGI), recursive self-improvement (RSI), and how brain–computer interfaces might let people and machines think together.
