# Awesome Agentic Robotics [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](http://creativecommons.org/publicdomain/zero/1.0/) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **Robotics is going into an agentic phase** — moving beyond monolithic, data-hungry end-to-end policies toward closed-loop, tool-using, self-verifying systems where AI for Software Engineering (AI4SE) converges with AI for Robotics (AI4R).

Instead of relying solely on ever-larger teleoperation datasets to learn every long-horizon behavior from scratch, modern agentic robotics wraps frontier reasoning, vision-language, and coding models inside structured **robot-use harnesses**: perception augmentation, skill libraries, executable code generation, self-verification loops, and evolutionary memory sitting atop visuomotor (VLA / diffusion / flow) and world-model substrates. This repository curates the foundational papers, 2026 agentic-robotics breakthroughs, CoRL workshops, and research talks defining this transition.

Much of this field currently moves faster in **conference workshops and tutorial tracks** than in journal pages: CoRL and ICRA sessions on harness design, verification, robot-use agents, and skill retention are where the arguments get made, and the recordings are often the only durable record of them. This repository curates those workshops and talks alongside the foundational robotics papers, 2026 robot-use agent and harness breakthroughs, verification frameworks, benchmarks, and a verified 114-paper BibTeX bibliography in **[`bib/references.bib`](bib/references.bib)**. Software-engineering milestones that seeded these patterns live in a separate companion track: **[`AI4SE.md`](AI4SE.md)**.

**Classification rule:** every paper is classified by **what the artifact IS**, not by which lab wrote it or which task it solves. Papers spanning multiple artifact types appear once in their primary category and are cross-linked via *See also* rather than duplicated.

---

## Interactive Literature Graph

Explore all 106 robotics papers and 22 CoRL/ICRA workshops & talks as an interactive literature graph — click any node to slide open its detail card (Page-1 cover or YouTube thumbnail, abstract, labels, arXiv/PDF/project links, and 1-hop neighbors):

- **Live site (GitHub Pages):** **[https://matbckh22.github.io/awesome-agentic-robotics/](https://matbckh22.github.io/awesome-agentic-robotics/)**
- **Full HD recording:** [`assets/demo.mp4`](assets/demo.mp4)

[![Interactive Literature Graph Demo](assets/demo.gif)](https://matbckh22.github.io/awesome-agentic-robotics/)

---

## Contents

- [Interactive Literature Graph](#interactive-literature-graph)
- [Tutorials, Taxonomies, and Overviews](#tutorials-taxonomies-and-overviews)
- [YouTube Videos, CoRL Workshops, and Talks](#youtube-videos-corl-workshops-and-talks)
- [Robot-Use Agents and Embodied Harnesses](#robot-use-agents-and-embodied-harnesses)
- [Code as Policies and Programmatic Control](#code-as-policies-and-programmatic-control)
- [Verification, Recovery, and Retention](#verification-recovery-and-retention)
- [Benchmarks and Audits](#benchmarks-and-audits)
- [World Models and World Action Models](#world-models-and-world-action-models)
- [Learned Policies: VLA, Diffusion, and Flow-Matching](#learned-policies-vla-diffusion-and-flow-matching)
- [Foundations and Early Bridges](#foundations-and-early-bridges)
- [AI4SE Milestones (Parallel Track)](AI4SE.md)
- [Related Curated Lists](#related-curated-lists)
- [Where We Think This Goes (Opinion)](#where-we-think-this-goes-opinion)
- [Contributing](#contributing)
- [Citation and License](#citation-and-license)

---

## Tutorials, Taxonomies, and Overviews

*Artifact: tutorial, taxonomy, position paper, or open research platform mapping the design space of agentic robotics across acting, building, and evolving.*

| Title & links | Date |
| --- | --- |
| **Agentic Policies: A Tutorial**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.06301) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://agenticpolicies.org/) [![Code](https://img.shields.io/badge/Code-343941?style=flat-square)](https://github.com/VT-Collab/agentic-tutorial) | 2026-12-03 |
| **RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.39431) | 2026-11-29 |
| **When the World Is the Test Suite: Agentic Intelligence for the Physical World**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.22291) | 2026-11-17 |
| **Envisioning Agentic Robotics: A New Era of Robotic Systems**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.18359) | 2026-11-13 |
| **Multimodal Embodied Agents: A Unified Capability-centric Perspective from Computer-Use to Robot-Use**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.30108) | 2026-10-21 |
| **The Bitter Lesson Comes to Robotics**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.25287) | 2026-10-18 |
| **Towards Agentic Robots: Model, Data, Environment, and Harness**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.20442) | 2026-10-14 |

---

## YouTube Videos, CoRL Workshops, and Talks

*Every YouTube link and workshop URL below has been verified live before merge. No guessed or unverified video IDs.*

### CoRL Workshops and Conference Recordings

- **[CoRL 2026 — World Models for Optimus (Patrick Cho, Austin)](https://www.youtube.com/watch?v=OANME3g4QZ4)** — CoRL 2026 presentation showcasing robot navigation clips generated by a world model with the policy in the loop.
- **[CoRL 2025 — Conference Livestream (Day 3)](https://www.youtube.com/watch?v=9lzFVQoc4Do)** *(Conference on Robot Learning)* — Full conference recording covering omni-perception, unified force/position control, skill discovery, and panels on *Control vs. Learning* and *Humanoids & Data*.
- **[CoRL 2024 MRM-D Workshop — Christian Gehring: Real-World Perspective on Mastering Robot Manipulation](https://www.youtube.com/watch?v=ZIzFwthEDOI)** *(Learning Systems and Robotics Lab)* — Talk from the CoRL 2024 Workshop on *Mastering Robot Manipulation in a World of Abundant Data*.
- **[CoRL 2024 — 3D-ViTac: Learning Fine-Grained Manipulation with Visuo-Tactile Sensing](https://www.youtube.com/watch?v=ZN3mHMNZC7Q)** — CoRL 2024 presentation combining visuo-tactile sensing with diffusion policies for dexterous manipulation.
- **[CoRL 2026 Review Playlist (sudoremove Podcast)](https://www.youtube.com/playlist?list=PLLYXs4EFjbmlC86qaN9FXSK7ib0y3h3jN)** — Field review covering how LLMs, agentic control, and frontier models reshaped CoRL 2026.

### CoRL 2026 Workshop Hubs

- **[CoRL 2026 Official Workshops & Tutorials](https://2026.corl.org/contributions/call-for-workshops)** — Official CoRL 2026 Austin workshops and tutorials portal.
- **[LEAP 2026 — 4th CoRL Workshop on Learning Effective Abstractions for Planning](https://leap-workshop.github.io/)** — CoRL 2026 workshop on abstractions, skills, and planning interfaces for long-horizon robotics.
- **[Scaling H2R @ CoRL 2026 — Scaling Laws and Diversity in Human-to-Robot](https://scaling-h2r-corl.github.io/)** — CoRL 2026 workshop examining human-to-robot transfer, diversity, and scaling laws.
- **[CoRL 2026 Workshop Index](https://aiworkshoptracker.com/conference/corl/2026/)** — Directory of all 28 CoRL 2026 workshops (including *Continually Self-Improving Robots*, *Oopsie Workshop*, and *EEAI*).

### Research Seminars and Deep-Dive Talks

- **[Robots That Predict the Future: Dyna-2 & Physical AI — Jason Ma (Dyna Robotics)](https://www.youtube.com/watch?v=BHiYomkfoGQ)** *(Latent Space)* — Deep dive on world-action models, agentic harnesses for hour-long physical workflows, and coding agents for robotics simulation.
- **[Princeton Robotics Seminar — Prof. Yunzhu Li (Columbia, Mar 2026)](https://www.youtube.com/watch?v=YizT9fKHrtY)** — *Scaling Robotic Manipulation via Structured World Models and Tactile Sensing*.
- **[Fall 2025 GRASP SFI — Suraj Nair (Physical Intelligence)](https://www.youtube.com/watch?v=wz1QzZY4Iaw)** — Architecture design, data scaling, and open research directions in Vision-Language-Action foundation models.
- **[Training General Robots for Any Task — Karol Hausman & Tobi Springenberg (Physical Intelligence)](https://www.youtube.com/watch?v=OJCT-HGxPjk)** *(Sequoia Capital)* — Behind the scenes of π₀, π\*₀.₆, and robotics' intelligence bottleneck.
- **[π₀: A Foundation Model for Robotics — Sergey Levine](https://www.youtube.com/watch?v=5mY71rGXAkM)** *(TWIML AI Podcast)* — Pretraining and post-training recipes pairing VLMs with flow-matching action experts.
- **[Learning, Reasoning, and Planning with Neuro-Symbolic Concepts — Jiayuan Mao (MIT)](https://www.youtube.com/watch?v=g3-uFiCQ_KI)** *(Paul G. Allen School)* — Neuro-symbolic planning and embodied reasoning (CoRL Language & Robot Learning context).
- **[Stanford Seminar — Modeling Humans for Humanoid Robots (Xiaolong Wang, UCSD)](https://www.youtube.com/watch?v=uQ-5BryUNv8)** *(Stanford Online)* — Connecting human-level VLA reasoning with low-level dexterous and whole-body robot skills.
- **[Can We Control Robots Zero-Shot? Unpacking Show-Harness](https://www.youtube.com/watch?v=Mjz0Ikua8Xk)** — Walkthrough of embodied harness design enabling VLM agents to control robots zero-shot.
- **[Prime Agent: Self-Improving RLM Harness — Seth Karten (Prime Intellect)](https://www.youtube.com/watch?v=IBf6bdqHgTU)** — Discussion on continual harnesses, persistent state, tools, and recursive subagent orchestration.
- **[新一代 LLM 正在解锁 Robot-Use Agents：通用模型如何改写机器人控制 (ZH)](https://www.youtube.com/watch?v=k6kNSQI3_zM)** — Chinese deep dive tracing RT-2 and Code as Policies to modern robot-use agents, skill libraries, and latency bottlenecks.
- **[Agentic Robotics Paper Walkthrough: ENPIRE, ASPIRE & GaP — hu-po (Oct 2026, 1h 34m)](https://www.youtube.com/watch?v=Hco-tpjsEuc)** — Deep walkthrough connecting coding agents, reusable robot skills, and iterative policy improvement *(via kairunwen/Awesome-Robot-Use-Agent)*.
- **[MIT Robotics Seminar — Ken Goldberg: Good Old-Fashioned Engineering Can Close the 100,000 Year "Data Gap" in Robotics (Nov 2025)](https://www.youtube.com/watch?v=EtK5es0jVM4)** — Case for uniting classical robotics engineering, simulation, and foundation models.
- **[Fall 2026 GRASP on Robotics — Andrea Bajcsy (CMU): What Does Safety Mean for Generalist Robots?](https://www.youtube.com/watch?v=DN2pIV-eASA)** — Systematically uniting VLMs and latent world models with classical safety-control guarantees.
- **[Train An Imaginative Agent — Jiaxin Ge (UC Berkeley & Meta FAIR)](https://www.youtube.com/watch?v=VD9kyAqLFI0)** — Omni world-policy models, agentic RL, and Code-as-Policy play loops.
- **[Stanford CS329Z: Engineering AI Agents (Fall 2026, 19 lectures)](https://www.youtube.com/playlist?list=PLPRcF5HR02_U)** — Diyi Yang, Michael Ryan & John Yang on agent harnesses, memory, evaluation, safety, and SWE-bench *(via kairunwen/Awesome-Robot-Use-Agent)*.
- **[CMU CS 11-768: AI Agents 2026 (Sep 2026)](https://www.youtube.com/playlist?list=PLSN0qpDfUvTM)** — Daniel Fried & Graham Neubig on software and tool-using AI agents *(via kairunwen/Awesome-Robot-Use-Agent)*.
- **[Stanford CS329A: Self-Improving AI Agents — Course Overview (Aug 2026)](https://www.youtube.com/watch?v=6YnLB0XbTnI)** — Curriculum overview on feedback-driven self-improving agent loops *(via kairunwen/Awesome-Robot-Use-Agent)*.

---

## Robot-Use Agents and Embodied Harnesses

*Artifact: a **runtime** — perception augmentation, tools, context, execution, and feedback — with a frontier or post-trained model inside it, rather than a standalone policy.*

| Title & links | Date |
| --- | --- |
| **Fast-RUA: Post-Training a Real-Time Robot-Use Agent**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.06021) | 2026-12-03 |
| **CARE-VLA: Context-Aware Retrieval of Execution Experience for Agentic VLA Planning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.05148) | 2026-12-03 |
| **Lower Cost, Better Actions: ManipISA for Open-Weight Robot Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.05002) [![Code](https://img.shields.io/badge/Code-343941?style=flat-square)](https://github.com/Harbara-Ai/ManipISA) | 2026-12-03 |
| **PAT: A Local Physical Agent That Teaches Its Own VLA**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.04896) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://lukelin-web.github.io/pat-website/) | 2026-12-03 |
| **ANCHOR: An Executive Runtime Harness for Zero-Shot Vision-Language Navigation and Mobile Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.02981) | 2026-12-02 |
| **Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.02557) | 2026-12-01 |
| **Harness$^2$: Building Robotic Harnesses with a VLM Harness for Fine-Grained Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.41846) | 2026-11-30 |
| **RA-RT: Robot Agents in Real Time via Learned Asynchronous Skill Scheduling**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.40946) | 2026-11-30 |
| **Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.34778) | 2026-11-25 |
| **Training Reasoning Models in Simulation to Natively Use Real Robots**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.18562) | 2026-11-13 |
| **Reins: Frontier Multimodal Models Driving Real Robot Arms on Long-Horizon Tasks, Zero-Shot**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.16632) | 2026-11-12 |
| **JustRUA: A Controlled Study of GPT-6 Robot-Use Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.16009) | 2026-11-11 |
| **On Agentic Manipulation Policies**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.09892) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://apple-aiml-research.github.io/ml-amp/) | 2026-11-06 |
| **Do Agentic Policies Need to Look at Every Step? Geometric Abstraction for Reasoning and Action**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.05058) | 2026-11-03 |
| **Democratizing Robot-Use Agents: A Unified Harness with Open Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.01560) | 2026-11-01 |
| **HexaShell: A Universal Harness for Robot Coding Agents in Simulation and the Real World**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.23479) | 2026-10-16 |
| **Has GPT-6-Astra Achieved Embodied Intelligence?**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.22471) | 2026-10-15 |
| **TacZero: Training-Free Peg Insertion Using a General-Purpose Vision-Language Model with Tactile Feedback**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.07621) | 2026-10-06 |
| **OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.02459) [![Code](https://img.shields.io/badge/Code-343941?style=flat-square)](https://github.com/terminalworld/OpenRUA) | 2026-10-01 |
| **Fewer Tokens, Better Action: GPT-6 Astra Robot Agents with 14% Higher Success Rate but 65% Fewer Tokens**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.01939) | 2026-10-01 |
| **Robo-Harness K1: Harnessing Robot-Use Agents via Perception Augmentation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.29389) | 2026-09-24 |
| **HarnessPAI: An Evolving Harness for Physical AI**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.29166) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://darwin-agent.github.io/HarnessPAI) | 2026-09-24 |
| **Agent as Policy for Robotic Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.12541) | 2026-09-11 |
| **Show-Harness: Just a VLM Agent Can Play Robots**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.10522) | 2026-09-09 |
| **RoboHarness: Memory-Driven Orchestration of Heterogeneous Robot Policies for Long-Horizon Planning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2607.18060) | 2026-07-20 |
| **VIA: Visual Interface Agent for Robot Control**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2607.11119) | 2026-07-13 |
| **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2607.08448) [![Code](https://img.shields.io/badge/Code-343941?style=flat-square)](https://github.com/RLinf/RPent) | 2026-07-09 |
| **RHO: Your Coding Agent is Secretly a Roboticist**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2606.16458) | 2026-06-15 |
| **RoboClaw: An Agentic Framework for Scalable Long-Horizon Robotic Tasks**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2603.11558) | 2026-03-12 |

---

## Code as Policies and Programmatic Control

*Artifact: executable code or control graphs synthesized and adapted by coding agents, often running without the LLM in the inner control loop.*

| Title & links | Date |
| --- | --- |
| **SCAR: Stage-Contracted Adaptation and Refinement of Executable Code Policies for Robot Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.01225) | 2026-12-01 |
| **TouchMem: Improving Embodied Coding Agents with Tactile Memory**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.01109) | 2026-12-01 |
| **Physical Coding for Brownfield Laboratory Automation with Multi-Modal Agentic Mobile AI Robot**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.00384) | 2026-11-30 |
| **CaAP: Code as Adaptive Policies for Cold-Start Robot Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.40563) | 2026-11-30 |
| **Code as Tactile Supervisor: Grounding Robot Agents with Demonstration Priors and Tactile Supervision**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.38632) | 2026-11-28 |
| **Atomic Policy: Composing Atomic Manipulation Skills with Agentic Reasoning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.32813) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://aaronzkd.github.io/atomic-policy/) | 2026-11-24 |
| **Objectives as Policies: Vision-Language Model Cost Programs for Contact-Rich Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.18298) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://zihaolu001.github.io/oap-project/) | 2026-11-13 |
| **ACE-CaP-0: Real-World Code-as-Policies in the Era of Experience**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.16872) | 2026-11-12 |
| **FORCA: A Force-Aware Coding Agent for Contact-Rich Robot Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.31841) | 2026-10-22 |
| **Make Code as Policy Great Again: Frontier Agents Write, Call, and Evolve Robot Tools**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.39018) | 2026-09-30 |
| **RAPID: Robot Agentic Programming from Demonstrations**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.30249) | 2026-09-24 |
| **RACaP: Agentic Reasoning, Acting, and Coding as Policies for Evolvable Robot Learning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.29394) | 2026-09-24 |
| **GaP: A Graph-as-Policy Multi-Agent Self-Learning Harness For Variational Automation Tasks**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2607.05369) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://graph-robots.github.io/gap) | 2026-07-06 |
| **CaP-X: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2603.22435) (See also: [Benchmarks and Audits](#benchmarks-and-audits)) | 2026-03-23 |
| **ALRM: Agentic LLM for Robotic Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2601.19510) | 2026-01-27 |
| **ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2409.01652) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://rekep-robot.github.io/) | 2024-09-03 |
| **VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2307.05973) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://voxposer.github.io) | 2023-07-12 |
| **Code as Policies: Language Model Programs for Embodied Control**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2209.07753) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://code-as-policies.github.io) (See also: [Foundations and Early Bridges](#foundations-and-early-bridges)) | 2022-09-16 |

---

## Verification, Recovery, and Retention

*Artifact: a verifier, safety guardrail, trajectory diagnostician, System-1/System-2 alignment loop, skill-evolution mechanism, or agentic data-curation pipeline that establishes whether a behavior worked and retains that evidence. This remains the most load-bearing bottleneck in deploying agentic robots.*

| Title & links | Date |
| --- | --- |
| **Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.06252) | 2026-12-03 |
| **Evidence-Grounded Trajectory Diagnosis for Robot Harness Improvement**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.05648) | 2026-12-03 |
| **Agentic Hill Climbing: Test-Time Policy Optimization for Robot Learning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.05579) | 2026-12-03 |
| **RoboIntervene: A Dataset for Learning When to Step In and How to Recover Robot Policy Execution**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.05133) | 2026-12-03 |
| **ActiveMoMa: Distilling Verified Active Recovery for Efficient Agentic Mobile Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.03729) | 2026-12-02 |
| **EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.03276) | 2026-12-02 |
| **InSync: Aligning System 1 and System 2 in Agentic Robotics via Reinforcement Learning**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.04415) | 2026-12-01 |
| **GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.02290) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://gigaevo-robotics.github.io) | 2026-12-01 |
| **RoboVerify: A Self-Verification Framework for Agentic Robotics**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.40769) | 2026-11-30 |
| **What Can a VLA Learn from the Agent That Calls It? Task-Level Experience Distillation for Embodied Navigation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.16246) | 2026-11-12 |
| **LEASH: Stay Safe in Agentic Robotics**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.14115) | 2026-11-10 |
| **Know When to Escalate: Critic-Guided Adaptive Execution for Cloud-Local Embodied Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.30587) | 2026-10-22 |
| **SEAR: Self-Evolving Agentic Robotics**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.18792) | 2026-10-13 |
| **RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.12424) | 2026-10-08 |
| **Zetta $ζ$: An Efficient Closed-Loop Embodied Harness for Self-Evolving Physical Intelligence**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2608.16590) | 2026-08-17 |
| **ASPIRE: Agentic /Skills Discovery for Robotics**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2607.00272) | 2026-06-30 |
| **ENPIRE: Agentic Robot Policy Self-Improvement in the Real World**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2606.19980) | 2026-06-18 |

---

## Benchmarks and Audits

*Artifact: an evaluation suite, procedural task generator, scaling study, or deployment/safety audit. Note: aggregate scores are **not** directly comparable across benchmarks unless task definitions, denominators, and trial counts are explicitly matched.*

| Title & links | Date |
| --- | --- |
| **What Does the Success Rate Hide? Auditing Open-Weight Code-as-Policy Benchmarks for Deployment**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.02930) | 2026-12-02 |
| **RoboEscape: Generating Verifiable Escape Rooms for Long-Horizon Robot-Use Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.02012) | 2026-12-01 |
| **When Coding Agents Get Arms: Safety Risks Across the Digital-Physical Boundary**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.11438) | 2026-11-08 |
| **RoboARCade: Benchmarking Agentic Robot Control**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.08209) | 2026-11-05 |
| **RoboColosseum: Evaluating Physical Intelligence at Scale In-The-Wild**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2611.02497) | 2026-11-02 |
| **RobotAgentBench: Towards Open-world Robot Autonomy**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.34649) | 2026-10-26 |
| **Where is Physical RSI capability from? An Observational Scaling Law of LLM-as-policy**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.26848) | 2026-10-19 |
| **RobotWorld: Benchmarking Multimodal Agents for Robot Use Across Diverse Tasks and Embodiments**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.10409) | 2026-10-07 |
| **Are Frontier VLM Agents Ready to Be Robot Generalists? An Empirical Study with the Embodied Agent Arena**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.00854) | 2026-10-01 |
| **LIBERO-Agent: Evaluating General-Purpose Agents for Direct Embodied Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2609.39507) | 2026-09-30 |
- *See also:* **CaP-X** (coding-agent manipulation benchmark in [Code as Policies](#code-as-policies-and-programmatic-control)) and **SWE-bench** (execution-verified software benchmark in [`AI4SE.md`](AI4SE.md)).

---

## World Models and World Action Models

*Artifact: a predictive model that forecasts future physical observations/states and/or jointly generates video rollouts and robot actions — distinct from pure policies because predictive dynamics provide a built-in forward check.*

| Title & links | Date |
| --- | --- |
| **Agentic World Action Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2610.30136) | 2026-10-21 |
| **World Action Models are Zero-shot Policies**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2602.15922) | 2026-02-17 |
| **Genie Envisioner: A Unified World Foundation Platform for Robotic Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2508.05635) | 2025-08-07 |
| **DreamGen: Unlocking Generalization in Robot Learning through Video World Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2505.12705) [![Code](https://img.shields.io/badge/Code-343941?style=flat-square)](https://github.com/NVIDIA/GR00T-Dreams) | 2025-05-19 |
| **Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2312.13139) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://GR1-Manipulation.github.io) | 2023-12-20 |

---

## Learned Policies: VLA, Diffusion, and Flow-Matching

*Artifact: a trained policy (or large-scale robot dataset) mapping observations directly to actions — forming the low-level motor substrate beneath agentic orchestration.*

| Title & links | Date |
| --- | --- |
| **$π^{*}_{0.6}$: a VLA That Learns From Experience**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2511.14759) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://www.pi.website/blog/pistar06) | 2025-11-18 |
| **Gemini Robotics 1.5: Pushing the Frontier of Generalist Robots with Advanced Embodied Reasoning, Thinking, and Motion Transfer**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2510.03342) | 2025-10-02 |
| **$π_{0.5}$: a Vision-Language-Action Model with Open-World Generalization**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2504.16054) | 2025-04-22 |
| **Hi Robot: Open-Ended Instruction Following with Hierarchical Vision-Language-Action Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2502.19417) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://www.pi.website/research/hirobot) | 2025-02-26 |
| **$π_0$: A Vision-Language-Action Flow Model for General Robot Control**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2410.24164) | 2024-10-31 |
| **OpenVLA: An Open-Source Vision-Language-Action Model**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2406.09246) | 2024-06-13 |
| **Octo: An Open-Source Generalist Robot Policy**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2405.12213) | 2024-05-20 |
| **DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2403.12945) | 2024-03-19 |
| **Open X-Embodiment: Robotic Learning Datasets and RT-X Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2310.08864) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://robotics-transformer-x.github.io) | 2023-10-13 |
| **RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2307.15818) | 2023-07-28 |
| **Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2304.13705) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://tonyzhaozh.github.io/aloha/) | 2023-04-23 |
| **Diffusion Policy: Visuomotor Policy Learning via Action Diffusion**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2303.04137) | 2023-03-07 |
| **RT-1: Robotics Transformer for Real-World Control at Scale**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2212.06817) | 2022-12-13 |
| **Flow Matching for Generative Modeling**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2210.02747) | 2022-10-06 |
| **CLIPort: What and Where Pathways for Robotic Manipulation**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2109.12098) | 2021-09-24 |

---

## Foundations and Early Bridges

*Artifact: pre-2023 / early-2023 bridges establishing that language and multimodal models can select, sequence, ground, or revise robotic behaviors.*

| Title & links | Date |
| --- | --- |
| **PaLM-E: An Embodied Multimodal Language Model**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2303.03378) | 2023-03-06 |
| **ProgPrompt: Generating Situated Robot Task Plans using Large Language Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2209.11302) | 2022-09-22 |
| **Inner Monologue: Embodied Reasoning through Planning with Language Models**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2207.05608) | 2022-07-12 |
| **Do As I Can, Not As I Say: Grounding Language in Robotic Affordances**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2204.01691) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://say-can.github.io/) | 2022-04-04 |
| **Language Models as Zero-Shot Planners: Extracting Actionable Knowledge for Embodied Agents**<br>[![arXiv](https://img.shields.io/badge/arXiv-b31b1b?style=flat-square)](https://arxiv.org/abs/2201.07207) [![Project page](https://img.shields.io/badge/Project%20page-2867a0?style=flat-square)](https://huangwl18.github.io/language-planner) | 2022-01-18 |
- *See also:* **Code as Policies** (2022) in [Code as Policies and Programmatic Control](#code-as-policies-and-programmatic-control).

---

## Related Curated Lists

*Sibling community catalogues tracking the broader Robot-Use Agent and Agentic Robotics ecosystem.*

- **[Awesome Robot Use Agent (kairunwen)](https://github.com/kairunwen/Awesome-Robot-Use-Agent)** · **[Interactive Catalogue](https://kairunwen.github.io/Awesome-Robot-Use-Agent/#catalogue)** — Comprehensive searchable catalogue of RUA papers, open-source projects, datasets, benchmarks, and social demos.
- **[Awesome Robot Use Agent (visitworld123)](https://github.com/visitworld123/Awesome-Robot-Use-Agent)** — Curated collection covering robot-use agents, tool-based robot control, embodied runtimes, and self-evolving robotic systems.
- **[awesome-agentic-robotics (YanjieZe)](https://github.com/YanjieZe/awesome-agentic-robotics)** — Large-scale reading list tracking agentic robotics literature.
- **[Awesome Frontier Models as Robot Policies (liuxjerry)](https://github.com/liuxjerry/awesome-frontier-models-as-robot-policies)** — Curated list and benchmark leaderboards tracking frontier LLMs/VLMs used as robot policies and harnesses.
- **[awesome-agentic-robotics (jiaming-ai)](https://github.com/jiaming-ai/awesome-agentic-robotics)** — Companion taxonomy and paper list for *A Survey of Agentic Robotics: Toward Continual Self-Improvement*.
- **[Agentic Robotics (Datawhale)](https://github.com/datawhalechina/agentic-robotics)** — Open-source Chinese tutorial and simulation lab series on robot-use agent architectures.
- **[awesome-robot-use-agents (nssmd)](https://github.com/nssmd/awesome-robot-use-agents)** — Five-axis catalogue of 600+ verified papers on foundation-model agents operating robots, with open-weight model snapshots.

---

## Where We Think This Goes (Opinion)

> *Note: This short section states the maintainers' thesis, explicitly separated from the curated bibliography above.*
>
> The bottleneck in agentic robotics is the verifier, not the model. A generalist that cannot produce a checkable intermediate artifact stays a demo; the deployable form is a frozen, reviewed program (or skill graph) with an independent success check and a cycle-time budget. Watch verification, not parameter counts.

---

## Contributing

Contributions are warmly welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Run `python3 scripts/check_awesome.py` before submitting to verify TOC anchors, zero duplicate arXiv entries, and BibTeX parity.

---

## Citation and License

If you find this curated list helpful for your research or reading group, feel free to star the repository or cite it:

```bibtex
@misc{awesome_agentic_robotics_2026,
  title  = {Awesome Agentic Robotics},
  author = {MATBckh22 and Contributors},
  year   = {2026},
  url    = {https://github.com/MATBckh22/awesome-agentic-robotics}
}
```

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, the contributors have waived all copyright and related or neighboring rights to this work under the [CC0 1.0 Universal](LICENSE) license.
