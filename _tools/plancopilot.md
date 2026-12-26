---
layout: page
title: PlanCopilot
description: A natural-language chat interface for exploring plan spaces with PlanPilot, based on the BSc project of Paul Horn.
github: https://github.com/paulhorn0/PlanningCopilot
img:
importance: 8
category: work
related_publications: true
---

**PlanCopilot is based on the Bachelor's project of Paul Horn.**

PlanCopilot is a chat-based front end for [PlanPilot](/tools/planpilot/)
{% cite gnad-et-al-kr2025 %} that lets users explore the plan space of a
classical planning task in natural language. A large language model translates
user requests into PlanPilot commands and explains the results. The model is
deliberately not asked to plan or count solutions itself: all planning reasoning
is done by PlanPilot.

The tool and a user study comparing it to the original PlanPilot interface are
described in our paper
[A Natural Language Copilot for Interactive Plan Space Exploration](https://icaps26.icaps-conference.org/files/workshops/lm4plan/19_A_Natural_Language_Copilot_-1.pdf)
by Paul Horn and Daniel Gnad, presented at the
[LM4Plan workshop](https://icaps26.icaps-conference.org/program/workshops/lm4plan/)
at ICAPS 2026.

The implementation is available on
[GitHub](https://github.com/paulhorn0/PlanningCopilot). Running it requires an
OpenAI API key.
