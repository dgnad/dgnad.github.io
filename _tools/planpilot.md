---
layout: page
title: PlanPilot
description: Interactive exploration of the plan space of classical planning problems.
github: https://github.com/dgnad/planpilot
img:
importance: 2
category: work
related_publications: true
---

PlanPilot lets users interactively explore the plan space of a classical
planning task by activating or deactivating meaningful plan facets, making it
easier to understand the different solutions a problem admits. It supports both
PDDL and SAS+ inputs, encoding the task as an answer set program and navigating
it with the fasb tool.

The tool builds on our work on interactive plan-space exploration
{% cite gnad-et-al-kr2025 %} and on counting and reasoning with plans
{% cite speck-et-al-aaai2025 %}, and is presented as a system demonstration
{% cite kornherr-et-al-icaps2025systemdemos %}.

The implementation is available on
[GitHub](https://github.com/dgnad/planpilot).

Demo videos:
[video 1](https://youtu.be/stovYamkur0),
[video 2](https://youtu.be/75UngGNr5bc).

See also the related [Planalyst](/tools/planalyst/) project for counting and
reasoning about plans.

For a natural-language chat interface to PlanPilot, see
[PlanCopilot](/tools/plancopilot/).
