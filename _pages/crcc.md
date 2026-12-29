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
diagram: Simulated features arranged by site and by label, followed by the cross-site sampling ablation from Table 4.
stages:
  - name: Site effects
    note: Circles and diamonds identify two recording sites. Color indicates study group. The simulated points cluster by site, so the representation still carries strong information about the recording environment.
  - name: Pair sampling
    note: The objective pulls together participants who share a label across sites and separates those with different labels at one site. These illustrative coordinates do not represent individual participants.
  - name: Held-out test
    note: Site 1, eyes open, Table 4. Each tick marks the control without cross-site sampling. The two rows show balanced accuracy within the training sites and on the unseen site.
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
