---
layout: study
lang: en
permalink: /projects/workbench/
section: projects
slug_id: workbench
title: WorkBench · Zhengyi Liu
description: Replayable office tasks for AI agents. An example shows how to repair a failed tool call and verify the resulting database and email history.
model: WorkBench
lab: Office agents · Training data and evaluation
dates: Dec 2026 – Present
subtitle: Repairing failed tool calls in a replayable office
lede: Move a design review to Wednesday at 10 a.m. and email both attendees in a single message. The agent sends the wrong time, then a correction. The calendar looks perfect. Did the agent succeed?
diagram: A simulated meeting reschedule shows four tool calls, a rollback before the incorrect edit, and two runs with identical calendars but different email histories.
stages:
  - name: Replay
    note: In this simulated task the agent finds Tuesday’s review, reads the attendee list, moves the meeting to Wednesday at 10 a.m. and sends one email to both attendees.
  - name: Repair
    note: The third call moves the review to 11 a.m. by mistake. The system keeps the two valid lookups, restores the state before the edit and retries the write. It skips the email on the faulty branch.
  - name: Verify
    note: Both calendars show the right time. Run A sends one correct notice. Run B sends an incorrect notice followed by a correction. Only A satisfies the one-email requirement.
resources:
  - label: WorkBench · Original open-source environment
    url: https://github.com/olly-styles/WorkBench
---

## More than one way to finish a task

One agent might check the calendar first. Another might look up contacts. Both orders can work, provided the agent moves the right meeting and notifies the right people. Checking the calendar alone would miss the incorrect email that already went out.

I built on the open-source WorkBench environment, giving **15 tools** a common interface across email, calendars, project management and customer records. I created 243 replayable environments spanning eight workflow families. Each run starts from a known snapshot. The verifier checks the final database state and the history of irreversible actions independently, so valid sequences can differ.

## Resume at the first error

A wrong calendar edit does not invalidate the earlier lookups. I recorded each call and its result, identified the first incorrect action and kept the valid steps before it. Replaying the remaining calls from the restored state lets me see how fixing one action changes later tool choices.

Of 480 initially unsuccessful runs, **274 passed verification** after repair. These are candidates for training. The experiment below counts demonstrations and task outcomes separately.

## New tasks in familiar workflows

I fine-tuned Qwen3-1.7B on 300 demonstrations and tested it on held-out tasks from six workflow families seen during training. Strict task success rose from **0% to 71.88%**. An independent check of 1,152 executions across both models agreed with the original verdict in every case.

The test measures performance on new instances of familiar workflows. Testing transfer to entirely new workflows would require holding out whole families during training.
