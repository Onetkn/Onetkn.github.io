---
layout: study
lang: en
permalink: /research/metric-bolt/
slug_id: metric-bolt
title: Metric-BolT · Zhengyi Liu
description: An animated walkthrough of temporal encoding, triplet learning and matching resting-state fMRI scans across years of brain development.
model: Metric-BolT
lab: Beijing University of Posts and Telecommunications · CAIMI
dates: Sep 2024 – Aug 2025
subtitle: Functional fingerprints of the developing brain
lede: Brain function changes through childhood and adolescence. Given a set of scans from four years ago, can a model still match a new scan to the same person?
diagram: A simulated example of temporal windows, triplet loss and nearest-neighbor identification.
stages:
  - name: Encoding
    note: Each trace represents a brain region. Overlapping windows yield one CLS vector each. Averaging the vectors gives a fingerprint for the scan. The illustration uses a small set of synthetic signals.
  - name: Triplet loss
    note: Relative to an anchor scan, another scan of the same person moves closer and a different person’s scan moves away. The axis shows cosine distance. Example distances and a margin of 0.7 illustrate how the loss reaches zero.
  - name: Retrieval
    note: Each row is a query scan and each column a reference scan. Brighter cells indicate smaller distances. The nearest reference wins independently for each row, so two queries can select the same column. The matrix is simulated.
---

## From five minutes of data to one vector

Each resting-state fMRI run in the ABCD study provides 375 time points across 219 brain regions. We wanted to capture individual differences that persist over years of development.

Metric-BolT divides the time series into overlapping windows. A dedicated CLS token summarizes the local context in each window. Averaging these output vectors yields one functional fingerprint for the entire scan.

## Measuring similarity

Two scans from the same person serve as the anchor and positive example. A scan from someone else provides a negative example. All three pass through the same encoder. We define distance as one minus cosine similarity and use the triplet loss

> L = max(0, d₊ − d₋ + m)

Here d₊ and d₋ are the distances from the anchor to the positive and negative examples. The animation uses the margin of 0.7 selected for the paper’s 80/10/10 split. With distances of 0.35 and 0.60, the loss is 0.45. It falls to zero once the negative example is at least 0.7 farther away than the positive one.

## My contribution

I contributed to model development, trained the encoder, tuned hyperparameters and ran benchmark comparisons. For evaluation, we built a reference database from one run and matched each query from another run independently to its nearest reference. We also swapped the query and reference sets to check the reverse direction.

For a consistent comparison across time, the paper reports a fixed cohort of 819 participants present at all three visits. Mean identification rates were **97.6%** between runs at year four, **93.9%** between years two and four and **85.4%** between baseline and year four. The four-year rate of 86.6% in the abstract comes from the main analysis with a different sample. See [Section 3.1](https://pmc.ncbi.nlm.nih.gov/articles/PMC12849230/).
