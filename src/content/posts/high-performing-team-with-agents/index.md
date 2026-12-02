---
title: "Your Team Ships More Than Ever. That Doesn't Make It High-Performing."
date: 2026-12-02
draft: false
description: "AI made teams faster and, according to DORA, less stable. The classic team playbook (Tuckman, Lencioni, Project Aristotle, DORA, SPACE) still works, but every page reads differently once agents are on the team. What changes, and what to do this quarter."
tags: ["Engineering Leadership", "High-Performing Teams", "AI Agents", "DORA", "Team Culture"]
categories: ["Engineering Leadership"]
showTableOfContents: true
icon: "users"
cover: ./team-playbook-with-agents.png
images: ["team-playbook-og.png"]
---

Look at your team's numbers for this quarter. More pull requests, more releases, more tickets closed. On paper, the best quarter you've had.

Now open the incident log.

If the two pictures don't match, you're not alone. The latest DORA report, built on survey answers from nearly 5,000 technology professionals, found that [90% of them now use AI at work](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report). AI adoption now goes together with higher delivery throughput. And, in the report's words, it "does continue to have a negative relationship with software delivery stability."

More output. More things breaking. Same team.

DORA's summary of the whole report is one line: [AI is an amplifier](https://dora.dev/dora-report-2025/). It makes strong teams stronger and struggling teams struggle faster. So the question for a leader isn't "are we using AI?" Everyone is. It's "what kind of team is the AI amplifying?"

## The playbook still works. The team changed.

Engineering leaders have a well-worn shelf of team frameworks. Tuckman's stages. Lencioni's five dysfunctions. Google's Project Aristotle. DORA's delivery metrics. SPACE. Daniel Pink's *Drive*.

None of them is wrong now. But all of them were written for a team made only of people. Today a good part of the work is drafted by something that isn't a person, can't be held accountable, and never says "I'm not sure about this."

So the frameworks still hold. What changes is what each one asks of you. Here's the shelf, reread with agents on the team.

![Figure 1: Eight classic team frameworks, reread with agents on the team. Hiring: hire for judgment, not typing speed; protect mastery, because juniors can delegate the learning. Growing: a new AI tool resets the team like a new hire; trust needs a human name on every agent change; psychological safety must cover "I approved code I didn't understand". Measuring: read speed and stability together; activity metrics like PR count become noise; weigh satisfaction and flow.](team-playbook-with-agents.png)

## 1. Hiring and motivating: judgment is the scarce skill

**Hire for judgment, not typing speed.** The classic advice is to hire T-shaped people: deep in one thing, broad across many. Agents make the horizontal bar wider for everyone, because they cover a lot of ground quickly. What's still scarce is the person who can look at a confident, well-formatted answer and say "this is wrong, and here's why." In interviews, spend less time on how fast someone builds and more on how well they review.

**Protect mastery.** Pink's *Drive* says people are motivated by autonomy, mastery and purpose. Agents are great for autonomy. They can quietly destroy mastery. A junior who lets the agent write everything ships quickly for six months and then can't debug the thing they shipped.

Anyone who has worked in a plant has seen this. An operator who only ever presses "auto" can't run the line the day auto fails. The fix there is not banning automation. It's making sure people still know how to run it by hand.

## 2. Growing the team: trust, ownership and safety

**A new AI tool resets the team.** Tuckman's model says every team goes through forming, storming, norming and performing, and that a new member or a reorganisation sends it back to the start. Adding agents, or switching from one AI tool to another, does the same. Habits change, reviews change, who-does-what changes. Expect a few weeks of storming, and plan for them instead of being surprised by them.

**Trust needs a human name.** Lencioni puts trust at the base of a team and accountability above it. With agents, accountability has a new failure mode: "the agent did it." That's not an owner. Every change an agent makes needs a person who approved it and would explain it to anyone who asks. If nobody would, it shouldn't merge.

**Psychological safety has a new sentence.** Google's Project Aristotle studied more than 180 teams and found that [psychological safety was far and away the most important of five dynamics](https://rework.withgoogle.com/intl/en/guides/understand-team-effectiveness) that set effective teams apart. One of its survey items was simply: "If I make a mistake on our team, it is not held against me."

In 2026 the mistake people are most afraid to admit is this one: *I approved code I didn't fully understand.* If that sentence can't be said out loud on your team, it's being said nowhere, and it's happening anyway. DORA found that [30% of respondents have little or no trust in the code AI generates](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report). Many of them are approving it anyway.

## 3. Measuring: read speed and stability together

**DORA has always measured both.** Speed (how often you deploy, how fast changes get out) and stability (how often a change breaks something, how long it takes to recover). Its central finding for years has been that the best teams are good at both, because the two support each other. AI tempts you to read only the first half of the dashboard. Don't. Put change failure rate and rework next to throughput, in the same meeting, every time.

**Activity becomes noise.** SPACE warned that activity metrics, like commits or pull requests, are the weakest signal of productivity. With agents, they're close to meaningless. An agent can open twenty pull requests before lunch. Give more weight to the parts that are harder to fake: whether people are satisfied with their work, and whether work flows without constant interruptions and rework.

![Figure 2: Faster, but more fragile. A balance with throughput on one side and stability on the other. Agents add weight to throughput; without reviews, ownership and safety, stability drops. Illustrative shape, not measured data.](faster-more-fragile.png)

## The shelf, reread

| Framework | What it said | What changes with agents | What to do |
|---|---|---|---|
| **T-shaped hiring** | Deep in one area, broad across many | Agents widen everyone's breadth | Hire and promote for review and judgment |
| **Drive** (Pink) | Autonomy, mastery, purpose | Mastery erodes if juniors delegate the learning | Juniors explain every agent change in their own words |
| **Tuckman** | New member or reorg resets the team | A new AI tool does the same | Plan a few weeks of storming per tool change |
| **Lencioni** | Trust at the base, then accountability | "The agent did it" is not an owner | A human name on every agent change |
| **Project Aristotle** | Psychological safety matters most | The feared mistake is approving what you don't understand | Make that sentence safe to say |
| **DORA** | Speed and stability go together | AI pushes speed up, stability down | Read change failure and rework next to throughput |
| **SPACE** | Activity is the weakest signal | PR and commit counts become noise | Weigh satisfaction and flow |

## A made-up example from the plant floor

An automation team of eight looks after the software that connects a factory's production lines to its planning system. They adopt coding agents in spring. Within two months, the number of merged changes roughly doubles, and the weekly review celebrates it.

Then a recipe change goes out on a Friday. It looks fine. On Saturday night, one line starts producing out-of-spec parts, and nobody on call can explain the change, because nobody fully understood it when they approved it. Two of the newer engineers had been approving agent changes they couldn't explain. Neither said so, because the weekly meeting only ever praised how much got merged.

The team didn't ban the agents. They changed three things. The weekly review now opens with rework and failed changes, not merge count. Every agent change needs one sentence, in the reviewer's own words, explaining what it does. And the team lead started the next retrospective by saying, "Last month I approved two changes I didn't understand. Here they are." The next week, four other people said the same.

(Made-up example, not a real company. Every piece of it is a pattern I've seen.)

## What to do this quarter

1. **Put stability next to speed.** Change failure rate and rework go on the same slide as throughput, in every review.
2. **Stop celebrating activity.** Drop PR and commit counts from anything that looks like a leaderboard.
3. **Add "explain it back".** Every agent-written change gets a one-line explanation from the person who approved it.
4. **Protect the learning.** Juniors do some work by hand, on purpose, and pair with someone senior on reviews.
5. **Go first.** In your next retrospective, admit one thing you approved without fully understanding it.

## The uncomfortable question

If someone on your team approved a change last week that they didn't understand, would they tell you?

If you're not sure, your team isn't high-performing yet. It's just fast.

## Takeaways

- **AI is an amplifier.** It makes strong teams stronger and weak habits show up faster.
- **More output is not better performance.** DORA links AI adoption to higher throughput and lower stability.
- **The classic frameworks still work.** What changes is what each one asks of the leader.
- **Hire and grow judgment.** Reviewing well is the scarce skill, and juniors need to keep learning the craft.
- **Make one sentence safe:** "I approved something I didn't understand." Everything else gets easier after that.

*Working through this with your team? I'm always happy to compare notes: hello@mcorte.com*
