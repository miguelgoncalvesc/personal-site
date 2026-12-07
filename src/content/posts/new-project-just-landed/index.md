---
title: "A New Project Just Landed. Don't Start Building Yet."
date: 2026-12-07
draft: false
description: "More than 80% of AI projects fail, and most of the failure is decided in the first two weeks. Before picking a tool, write five lines: what changes, the number and its baseline, the owner, the data you actually have, and a four-week version with a stop rule."
tags: ["AI Projects", "Strategy", "Operations", "Project Management", "Engineering Leadership"]
categories: ["AI & Automation"]
showTableOfContents: true
icon: "target"
cover: "./w50c-five-line-brief.png"
images: ["w50c-og.png"]
---

A new project just landed on your desk.

Someone senior saw a demo. A vendor sent a deck. The request fits in one line: *"Let's use AI for customer service"*, or for planning, or for invoices. And everyone, including you, feels the same pull: pick a tool, spin up a pilot, show something in two weeks.

That pull is how most of these projects die.

## The failure is decided before the build

In 2024, RAND [interviewed 65 experienced data scientists and engineers](https://www.rand.org/pubs/research_reports/RRA2680-1.html) about why AI projects fail. Their starting point is blunt: by some estimates, **more than 80%** of AI projects fail, **twice the rate** of IT projects that don't involve AI.

The interesting part is the list of root causes. The first one isn't the model, the data or the budget. It's that the people involved **misunderstand or miscommunicate the problem to solve**, and the number that should move.

A year later, S&P Global Market Intelligence [surveyed more than 1,000 companies](https://www.ciodive.com/news/AI-project-fail-data-SPGlobal/742590/) in North America and Europe. **42%** had abandoned most of their AI initiatives, up from **17%** the year before. The average company scrapped **46%** of its proofs of concept before they reached production.

Read RAND's five causes again with one question in mind: *when is this decided?* Four of the five are settled in the first two weeks, in a meeting room, long before anyone writes code.

![Figure 1: RAND's five root causes of AI project failure. Four are decided at intake (wrong problem, missing data, technology first, a problem beyond what AI can do today); only infrastructure shows up during the build. Source: RAND, 2024.](w50c-where-projects-die.png)

So the most valuable work on a new project happens before the build. And it's not technical.

## The five-line brief

Before anyone picks a tool, I ask for five lines. One page. Signed by the person who will own the result.

1. **What changes.** The decision or task that will be different, in the words of the person who does it today. Not the sponsor's words. Not the vendor's.
2. **The number that moves, and today's baseline.** If nobody can give you the baseline, measuring it is your first deliverable.
3. **The owner.** One person who will use this on Monday morning. A name, not a department.
4. **The data you actually have.** Not the data you think exists. Open it. Count the exceptions.
5. **The four-week version, and the result that makes you stop.** The smallest slice that proves value, and the number that tells you to walk away.

![Figure 2: The five-line brief. What changes, the number and its baseline, the owner, the data you actually have, and a four-week version with a stop rule.](w50c-five-line-brief.png)

It looks too simple. It isn't. Each line forces a conversation that most projects skip, and each skipped conversation shows up later as a delay, a rewrite or a pilot nobody uses.

## What it looks like on a real request

Here is an invented but very typical example.

The operations director of a 300-person distributor asks for *"AI to answer customer emails."* Five lines later, the project looks like this:

- **What changes:** customer service reps spend their mornings answering *"where is my order?"* emails.
- **The number:** about 40% of 600 daily emails are status questions. Median first reply: 9 hours.
- **The owner:** the customer service lead. She will use it, so she signs it.
- **The data:** order status lives in the ERP, but tracking numbers arrive by email from three carriers. One of them sends a PDF.
- **Four weeks:** draft replies automatically for orders from one carrier; a rep approves each one. Stop if fewer than 7 in 10 go out without edits.

Look at what happened. The project got smaller. It has a number, an owner and a stop rule. The risky part (the PDF carrier) surfaced on day three instead of week ten.

And one more thing came out of line 1: a tracking link in the order confirmation email might remove half of those questions before any AI is involved. Sometimes the best outcome of the brief is a cheaper project.

## Day-one instinct vs. what to do instead

| Day-one instinct | Do this instead | Why it matters |
|---|---|---|
| Pick the tool | Write the problem in the words of who does the work | RAND's #1 root cause is the wrong problem |
| Promise a demo in two weeks | Measure the baseline first | Without it, nobody can say it worked |
| "IT will own it" | Name one person who uses it on Monday | Adoption follows ownership |
| Assume the data exists | Open it and count the exceptions | Missing data is RAND's #2 cause |
| Plan the full rollout | Define a four-week slice and a stop rule | 46% of pilots get scrapped anyway; scrap early and cheap |

## What to do this week

If a project landed on your desk recently:

- **Book one hour with the person who does the work today.** Not the sponsor. Watch them do it.
- **Ask for the baseline.** If it doesn't exist, that's your first milestone.
- **Write the five lines and send them to the sponsor.** If they won't sign, you just learned the most important thing about the project.

## The uncomfortable question

If you had to kill this project in four weeks, would you know which result tells you to?

If the answer is no, you're not running a project yet. You're running a demo.

## Takeaways

- Most AI projects fail before the build, in how the problem is framed.
- Five lines (what changes, number, owner, data, four-week version) catch most of those failures in week one.
- The person who does the work today knows more about the problem than the sponsor or the vendor.
- A stop rule written on day one is cheaper than a pilot cancelled in month six.
- Sometimes the brief shows the answer isn't AI. That's a win, not a failure.

*Working through this with your team? I'm always happy to compare notes: hello@mcorte.com*
