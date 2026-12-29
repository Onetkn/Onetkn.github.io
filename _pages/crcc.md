---
layout: study
lang: en
permalink: /research/crcc/
slug_id: crcc
title: CRCC · Zhengyi Liu
description: How contrastive sampling across participants and acquisition sites changes zero-shot EEG transfer. An animated example and a controlled ablation.
model: CRCC
lab: Tsinghua University · Tsinghua Laboratory of Brain and Intelligence
dates: Jul 2025 – Feb 2026
subtitle: Generalizing EEG representations across recording sites
lede: Hospitals use different devices and protocols and recruit different populations. If an EEG model learns to recognize a hospital, how well will it perform somewhere new?
diagram: Simulated scalp maps, EEG traces and feature clusters illustrate site effects and pair sampling. The last scene compares balanced accuracy from Table 4.
stages:
  - name: Site effects
    note: The scalp maps and EEG traces are simulated. In feature space, shape identifies the recording site and color identifies the study group. The points cluster by site even when the groups differ.
  - name: Pair sampling
    note: The solid line connects a positive pair with the same label at different sites. The dashed line connects a negative pair with different labels at one site. Watch how the simulated points regroup by label.
  - name: Held-out test
    note: For the eyes-open test at site 1 (Table 4), each tick marks the baseline without cross-site sampling and each dot shows the result with it. Balanced accuracy fell 1.5 percentage points within sites and rose 4.1 points on the unseen site.
---

## Holding out an entire site

We studied EEG recordings from 827 participants at seven sites, comparing participants with major depressive disorder and healthy controls. We held out sites 1 and 5, then used ten-fold cross-validation by participant on the other five. We evaluated each model at the unseen sites without fine-tuning on local data.

For each person, we averaged the model’s predicted probabilities over EEG segments before assigning a label. Testing eyes-open and eyes-closed recordings separately gave four conditions across the two sites.

## Choosing the pairs

CRCC first learns EEG representations through masked reconstruction. Fine-tuning combines classification, contrastive learning and a site-adversarial objective. If positive pairs always come from the same hospital, a model can bring them together simply by recognizing the recording setup.

For a positive pair, we favor participants with **the same label at different sites**. For a negative pair, we favor **different labels at the same site**. Separate site discriminators for the two groups use gradient reversal to discourage the encoder from retaining site-specific cues.

## My contribution

I ran the multi-site benchmarks and comparisons with LaBraM and EEGPT. For the interpretability analysis, I used integrated gradients to estimate how each channel and frequency band contributed to predictions, then compared attribution patterns across training and held-out sites.

In the [ablation in Table 4](https://arxiv.org/pdf/2602.19138#page=8), cross-site sampling lowered within-site balanced accuracy from 84.7% to 83.2% while raising zero-shot balanced accuracy from 60.4% to 64.5%. Looking only at the first number would have hidden a 4.1 percentage point gain on the unseen site. This comparison is specific to the eyes-open condition at site 1.
