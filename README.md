# Awesome Agentic Robotics [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](http://creativecommons.org/publicdomain/zero/1.0/) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **Robotics is moving into a harness phase:** the frontier is no longer the policy alone, but the loop — tools, execution, verification, and retention — wrapped around it.

Robotics is also moving into an **engineering phase**: physical behaviors are becoming testable artifacts, developed, audited, and revised the way software is (**AI4SE4R**). This repository curates the foundational robotics papers, 2026 robot-use agent and harness breakthroughs, verification frameworks, benchmarks, CoRL workshops, and research talks defining this shift. Parallel software-engineering milestones that inspired this stack live in a dedicated companion track: **[`AI4SE.md`](AI4SE.md)**. A verified 54-paper BibTeX bibliography is available in **[`bib/references.bib`](bib/references.bib)**.

**Classification rule:** every paper is classified by **what the artifact IS**, not by which lab wrote it or which task it solves. Papers spanning multiple artifact types appear once in their primary category and are cross-linked via *See also* rather than duplicated.

---

## Contents

- [Tutorials, Taxonomies, and Overviews](#tutorials-taxonomies-and-overviews)
- [Robot-Use Agents and Embodied Harnesses](#robot-use-agents-and-embodied-harnesses)
- [Code as Policies and Programmatic Control](#code-as-policies-and-programmatic-control)
- [Verification, Recovery, and Retention](#verification-recovery-and-retention)
- [Benchmarks and Audits](#benchmarks-and-audits)
- [World Models and World Action Models](#world-models-and-world-action-models)
- [Learned Policies: VLA, Diffusion, and Flow-Matching](#learned-policies-vla-diffusion-and-flow-matching)
- [Foundations and Early Bridges](#foundations-and-early-bridges)
- [AI4SE Milestones (Parallel Track)](AI4SE.md)
- [YouTube Videos, CoRL Workshops, and Talks](#youtube-videos-corl-workshops-and-talks)
- [Where We Think This Goes (Opinion)](#where-we-think-this-goes-opinion)
- [Contributing](#contributing)
- [Citation and License](#citation-and-license)

---

## Tutorials, Taxonomies, and Overviews

*Artifact: tutorial, taxonomy, or open research platform mapping the design space of agentic robotics across acting, building, and evolving.*

- **[Agentic Policies: A Tutorial](https://arxiv.org/abs/2612.06301)** *(Dec 2026)* — Formalizes agentic policies, harness abstractions, tool interfaces, and open research problems in robot control.
- **[RoboAgentLab](https://arxiv.org/abs/2611.39431)** — *RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving* *(Nov 2026)*. Defines a three-axis taxonomy (Acting, Building, Evolving) paired with an open platform for studying agentic robot systems.

---

## Robot-Use Agents and Embodied Harnesses

*Artifact: a **runtime** — perception augmentation, tools, context, execution, and feedback — with a frontier or post-trained model inside it, rather than a standalone policy.*

- **[Fast-RUA](https://arxiv.org/abs/2612.06021)** — *Fast-RUA: Post-Training a Real-Time Robot-Use Agent* *(Dec 2026)*. Post-trains a robot-use agent to reduce control latency for real-time closed-loop execution.
- **[Neso](https://arxiv.org/abs/2612.02557)** — *Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning* *(Dec 2026)*. Applies reinforcement learning to unlock embodied robot-use control capabilities inside general-purpose LLMs.
- **[X-Harness / Toward Agentic Robotics](https://arxiv.org/abs/2611.34778)** — *Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents* *(Nov 2026)*. Large-scale controlled study measuring how harness design choices affect performance across models, VLAs, and world-model baselines.
- **[JustRUA](https://arxiv.org/abs/2611.16009)** — *JustRUA: A Controlled Study of GPT-6 Robot-Use Agents* *(Nov 2026)*. Controlled ablation study separating base model capability from harness scaffolding in GPT-6 robot-use agents.
- **[AMP1 / On Agentic Manipulation Policies](https://arxiv.org/abs/2611.09892)** — *On Agentic Manipulation Policies* *(Nov 2026)*. Formulates and empirically analyzes agentic manipulation policies compared against monolithic visuomotor baselines.
- **[Democratizing Robot-Use Agents](https://arxiv.org/abs/2611.01560)** — *Democratizing Robot-Use Agents: A Unified Harness with Open Models* *(Nov 2026)*. Evaluates a unified open harness enabling open-weight models to operate as robot-use agents.
- **[OpenRUA](https://arxiv.org/abs/2610.02459)** — *OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies* *(Oct 2026)*. Evaluates open robot-use agents acting directly as zero-shot visuomotor policies without task-specific robot retraining.
- **[Robo-Harness K1](https://arxiv.org/abs/2609.29389)** — *Robo-Harness K1: Harnessing Robot-Use Agents via Perception Augmentation* *(Sep 2026)*. Augments robot-use agents with structured visual and geometric perception tools inside the harness.
- **[Agent as Policy](https://arxiv.org/abs/2609.12541)** — *Agent as Policy for Robotic Manipulation* *(Sep 2026)*. Casts robotic manipulation directly as an agentic decision loop invoking perception, planning, and control primitives.

---

## Code as Policies and Programmatic Control

*Artifact: executable code or control graphs synthesized and adapted by coding agents, often running without the LLM in the inner control loop.*

- **[CaAP](https://arxiv.org/abs/2611.40563)** — *CaAP: Code as Adaptive Policies for Cold-Start Robot Manipulation* *(Nov 2026)*. Generates and adapts executable manipulation policy code online from execution feedback under cold-start settings.
- **[CaTS](https://arxiv.org/abs/2611.38632)** — *Code as Tactile Supervisor: Grounding Robot Agents with Demonstration Priors and Tactile Supervision* *(Nov 2026)*. Grounds code-generating robot agents using demonstration priors and tactile feedback for contact-rich manipulation.
- **[ACE-CaP-0](https://arxiv.org/abs/2611.16872)** — *ACE-CaP-0: Real-World Code-as-Policies in the Era of Experience* *(Nov 2026)*. Scales Code-as-Policies on physical robots by retaining structured execution experience across real-world trials.
- **[GaP](https://arxiv.org/abs/2607.05369)** — *GaP: A Graph-as-Policy Multi-Agent Self-Learning Harness For Variational Automation Tasks* *(Jul 2026)*. Represents control logic as evolving multi-agent policy graphs for variational automation tasks.
- **[CaP-X](https://arxiv.org/abs/2603.22435)** — *CaP-X: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation* *(Mar 2026)*. Framework for benchmarking and iteratively improving coding agents on robotic manipulation stacks. *(See also: [Benchmarks and Audits](#benchmarks-and-audits).)*
- **[ALRM](https://arxiv.org/abs/2601.19510)** — *ALRM: Agentic LLM for Robotic Manipulation* *(Jan 2026)*. Combines agentic tool invocation with programmatic motion synthesis for multi-step robotic manipulation.
- **[Code as Policies](https://arxiv.org/abs/2209.07753)** — *Code as Policies: Language Model Programs for Embodied Control* *(Sep 2022)*. Demonstrated that LLMs can synthesize hierarchical, reactive robot policy code from natural language instructions. *(See also: [Foundations and Early Bridges](#foundations-and-early-bridges).)*

---

## Verification, Recovery, and Retention

*Artifact: a verifier, System-1/System-2 alignment loop, skill-evolution mechanism, or agentic data-curation pipeline that establishes whether a behavior worked and retains that evidence. This is the shortest category today — and arguably the most load-bearing one.*

- **[Agentic Data Curation](https://arxiv.org/abs/2612.06252)** — *Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates* *(Dec 2026)*. Uses coding agents to curate and synthesize training trajectories that train learned policies toward privileged-code success rates.
- **[InSync](https://arxiv.org/abs/2612.04415)** — *InSync: Aligning System 1 and System 2 in Agentic Robotics via Reinforcement Learning* *(Dec 2026)*. Aligns slow deliberative reasoning (System 2) with fast visuomotor execution (System 1) via reinforcement learning.
- **[GigaEvo-Robotics](https://arxiv.org/abs/2612.02290)** — *GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots* *(Dec 2026)*. Converts failed rollouts into verified, reusable skills across simulation and real-world long-horizon tasks.
- **[RoboVerify](https://arxiv.org/abs/2611.40769)** — *RoboVerify: A Self-Verification Framework for Agentic Robotics* *(Nov 2026)*. Introduces automated self-verification loops so robot agents detect, diagnose, and recover from execution failures.
- **[ASPIRE](https://arxiv.org/abs/2607.00272)** — *ASPIRE: Agentic /Skills Discovery for Robotics* *(Jul 2026)*. Autonomously discovers, verifies, and retains reusable `/skills` libraries for robotic manipulation.

---

## Benchmarks and Audits

*Artifact: an evaluation suite, procedural task generator, or deployment audit. Note: aggregate scores are **not** directly comparable across benchmarks unless task definitions, denominators, and trial counts are explicitly matched.*

- **[OpenCaP Audit](https://arxiv.org/abs/2612.02930)** — *What Does the Success Rate Hide? Auditing Open-Weight Code-as-Policy Benchmarks for Deployment* *(Dec 2026)*. Audits open-weight Code-as-Policy benchmarks to surface reliability, safety, and deployment failures obscured by headline success rates.
- **[RoboEscape](https://arxiv.org/abs/2612.02012)** — *RoboEscape: Generating Verifiable Escape Rooms for Long-Horizon Robot-Use Agents* *(Dec 2026)*. Procedurally generates verifiable multi-stage escape-room environments to evaluate long-horizon reasoning and recovery in robot-use agents.
- *See also:* **CaP-X** (coding-agent manipulation benchmark in [Code as Policies](#code-as-policies-and-programmatic-control)) and **SWE-bench** (execution-verified software benchmark in [`AI4SE.md`](AI4SE.md)).

---

## World Models and World Action Models

*Artifact: a predictive model that forecasts future physical observations/states and/or jointly generates video rollouts and robot actions — distinct from pure policies because predictive dynamics provide a built-in forward check.*

- **[DreamZero](https://arxiv.org/abs/2602.15922)** — *World Action Models are Zero-shot Policies* *(Feb 2026)*. Demonstrates joint video-and-action World Action Models acting as zero-shot manipulation policies.
- **[Genie Envisioner](https://arxiv.org/abs/2508.05635)** — *Genie Envisioner: A Unified World Foundation Platform for Robotic Manipulation* *(Aug 2025)*. Unifies video world modeling, policy learning, and closed-loop neural evaluation for robotic manipulation.
- **[DreamGen](https://arxiv.org/abs/2505.12705)** — *DreamGen: Unlocking Generalization in Robot Learning through Video World Models* *(May 2025)*. Synthesizes neural robot trajectories via video world models to generalize policies to novel tasks and scenes.
- **[GR-1](https://arxiv.org/abs/2312.13139)** — *Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation* *(Dec 2023)*. Transfers large-scale generative video pretraining to multi-task visual robotic manipulation.

---

## Learned Policies: VLA, Diffusion, and Flow-Matching

*Artifact: a trained policy (or large-scale robot dataset) mapping observations directly to actions — forming the low-level motor substrate beneath agentic orchestration.*

- **[π\*₀.₆ / RECAP](https://arxiv.org/abs/2511.14759)** — *π\*₀.₆: a VLA That Learns From Experience* *(Nov 2025)* [[Blog](https://www.pi.website/blog/pistar06)]. Applies RL from experience and corrective feedback (RECAP) to improve VLA reliability on real-world long-horizon tasks.
- **[π₀.₅](https://arxiv.org/abs/2504.16054)** — *π₀.₅: a Vision-Language-Action Model with Open-World Generalization* *(Apr 2025)*. Co-trains on heterogeneous robot and web data to generalize manipulation policies to unseen homes.
- **[π₀](https://arxiv.org/abs/2410.24164)** — *π₀: A Vision-Language-Action Flow Model for General Robot Control* *(Oct 2024)*. Pairs a pretrained VLM backbone with a continuous flow-matching action expert for high-frequency dexterous control.
- **[OpenVLA](https://arxiv.org/abs/2406.09246)** — *OpenVLA: An Open-Source Vision-Language-Action Model* *(Jun 2024)*. Open 7B-parameter VLA trained on 970k real-world robot episodes.
- **[Octo](https://arxiv.org/abs/2405.12213)** — *Octo: An Open-Source Generalist Robot Policy* *(May 2024)*. Open transformer diffusion policy pretrained across diverse robots and adaptable to new observation and action spaces.
- **[DROID](https://arxiv.org/abs/2403.12945)** — *DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset* *(Mar 2024)*. Dataset of 76k in-the-wild manipulation trajectories across 564 scenes.
- **[Open X-Embodiment / RT-X](https://arxiv.org/abs/2310.08864)** — *Open X-Embodiment: Robotic Learning Datasets and RT-X Models* *(Oct 2023)*. Cross-embodiment dataset spanning 22 robot morphologies demonstrating positive multi-robot transfer.
- **[RT-2](https://arxiv.org/abs/2307.15818)** — *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control* *(Jul 2023)*. Coined the VLA paradigm by co-training web vision-language models with tokenized robot actions.
- **[ALOHA / ACT](https://arxiv.org/abs/2304.13705)** — *Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware* *(Apr 2023)*. Introduced Action Chunking with Transformers (ACT) and accessible low-cost bimanual teleoperation hardware.
- **[Diffusion Policy](https://arxiv.org/abs/2303.04137)** — *Diffusion Policy: Visuomotor Policy Learning via Action Diffusion* *(Mar 2023)*. Formulated visuomotor control as conditional denoising diffusion over action sequences.
- **[RT-1](https://arxiv.org/abs/2212.06817)** — *RT-1: Robotics Transformer for Real-World Control at Scale* *(Dec 2022)*. Multi-task tokenized vision-language transformer trained on real-world robotic manipulation data.
- **[Flow Matching](https://arxiv.org/abs/2210.02747)** — *Flow Matching for Generative Modeling* *(Oct 2022)*. Continuous normalizing flow objective powering modern fast action experts such as π₀ and π₀.₅.
- **[CLIPort](https://arxiv.org/abs/2109.12098)** — *CLIPort: What and Where Pathways for Robotic Manipulation* *(Sep 2021)*. Combines semantic CLIP representations ("what") with spatial Transporter networks ("where") for language-conditioned manipulation.

---

## Foundations and Early Bridges

*Artifact: pre-2023 / early-2023 bridges establishing that language and multimodal models can select, sequence, ground, or revise robotic behaviors.*

- **[PaLM-E](https://arxiv.org/abs/2303.03378)** — *PaLM-E: An Embodied Multimodal Language Model* *(Mar 2023)*. Injects continuous visual and sensor embeddings directly into an LLM for embodied planning and reasoning.
- **[Inner Monologue](https://arxiv.org/abs/2207.05608)** — *Inner Monologue: Embodied Reasoning through Planning with Language Models* *(Jul 2022)*. Closes the planning loop by feeding scene descriptions, success detectors, and human feedback back into an LLM planner.
- **[SayCan](https://arxiv.org/abs/2204.01691)** — *Do As I Can, Not As I Say: Grounding Language in Robotic Affordances* *(Apr 2022)*. Grounds LLM task proposals with learned value functions estimating physical skill affordances.
- **[Zero-Shot Planners](https://arxiv.org/abs/2201.07207)** — *Language Models as Zero-Shot Planners: Extracting Actionable Knowledge for Embodied Agents* *(Jan 2022)*. Translates high-level instructions into admissible action sequences using pretrained language models.
- *See also:* **Code as Policies** (2022) in [Code as Policies and Programmatic Control](#code-as-policies-and-programmatic-control).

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
