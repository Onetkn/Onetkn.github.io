---
layout: study
lang: en
permalink: /projects/fail2learn/
section: projects
slug_id: fail2learn
title: Fail2Learn · Zhengyi Liu
description: Using program execution traces to reward individual steps in code models. A controlled comparison of final-answer rewards, continued SFT and local transition rewards.
model: Fail2Learn
lab: Code models · Reinforcement learning
dates: Oct – Dec 2026
subtitle: What can a wrong answer teach a code model?
lede: A model adds when it should subtract on step three. Every later total may be off, even if the model correctly subtracts four on the final step. Can we recognize that operation and use it to train the model?
diagram: Two programs differ by one equality sign. A trace compares individual changes in two incorrect predictions, followed by paired results for three training methods.
stages:
  - name: One symbol
    note: Start at 10 and process 2, 1, 3, 5 and 4. Add when the condition holds and subtract otherwise. At 3, the strict comparison takes 13 to 10 and the inclusive one takes it to 16. The programs finish at 1 and 7.
  - name: Step credit
    note: Both predictions fail on the strict version. A correctly subtracts 4 to go from 11 to 7. B happens to land on 5 in the previous step, but only by subtracting 11 from 16. Checking the running total alone would misjudge both operations.
  - name: Results
    note: The left chart requires both final values to be correct. The right chart checks both changes at the equality boundary. Results cover 1,200 pairs and three random seeds. The first two scenes use illustrative examples.
resources:
  - label: GitHub
    url: https://github.com/Onetkn/Fail2Learn
  - label: Experiment report
    url: https://github.com/Onetkn/Fail2Learn/blob/master/stage2/REPORT.md
  - label: Model weights
    url: https://github.com/Onetkn/Fail2Learn/releases/tag/phase2-h800-v1
---

## A pair of programs, one symbol apart

I changed `x < c` to `x <= c` and ran both programs on identical inputs. Each loop has five iterations, exactly one of which hits the threshold. The model predicts the running totals for each version. A pair passes if both answers are valid integer lists and both final values are correct.

The pair isolates a single decision. Even a model that has memorized a common sequence of additions and subtractions needs to account for the equality case to get both answers right.

## Finding a correct step in a failed run

I fine-tuned Qwen2.5-Coder-7B-Instruct with LoRA on a single H800, then trained it with online GRPO. When the reward depends only on the final value, a group of incorrect answers receives all zeros. That gives the model no way to distinguish one answer from another.

I executed each program and recorded the change at each step. The **local transition reward** compares that change with the difference between successive predictions. If the true total goes from 5 to 1 and the prediction goes from 11 to 7, both subtract four. The reward credits that operation while leaving the earlier mistake visible.

## Where the improvement held up

Across 1,200 program pairs, mean paired accuracy was **6.50%** with final-value GRPO, **13.67%** with local transition rewards and **13.64%** with continued supervised fine-tuning (SFT). A gap of 0.03 percentage points gives no evidence that local rewards beat continued SFT.

At the equality boundary, the local reward model predicted both changes correctly on **57.53%** of pairs, compared with **51.92%** for continued SFT. When the same programs were rewritten without changing their meaning, paired accuracy fell to 6.67% and 8.92%, respectively. The gains at the boundary did not reliably transfer to different ways of writing the same code.
