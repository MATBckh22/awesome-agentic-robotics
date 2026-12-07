# Awesome Agentic Robotics [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](http://creativecommons.org/publicdomain/zero/1.0/) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **Robotics is moving into a harness phase:** the frontier is no longer the policy alone, but the loop — tools, execution, verification, and retention — wrapped around it.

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

- **[Agentic Policies: A Tutorial](https://arxiv.org/abs/2612.06301)** *(Dec 2026)* — Formalizes agentic policies, harness abstractions, tool interfaces, and open research problems in robot control.
- **[RoboAgentLab](https://arxiv.org/abs/2611.39431)** — *RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving* *(Nov 2026)*. Defines a three-axis taxonomy (Acting, Building, Evolving) paired with an open platform for studying agentic robot systems.
- **[Envisioning Agentic Robotics](https://arxiv.org/abs/2611.18359)** — *Envisioning Agentic Robotics: A New Era of Robotic Systems* *(Nov 2026)*. Synthesizes the emergence of frontier-model-driven agentic harnesses matching or exceeding task-specific policies across embodied benchmarks.
- **[The Bitter Lesson Comes to Robotics](https://arxiv.org/abs/2610.25287)** *(Oct 2026)* — Tracks general-purpose multimodal language models directly commanding robotic end-effector poses and analyzes the shift toward scalable general models.
- **[Towards Agentic Robots](https://arxiv.org/abs/2610.20442)** — *Towards Agentic Robots: Model, Data, Environment, and Harness* *(Oct 2026)*. Surveys the four pillars of agentic robotics across foundation models, data pipelines, interactive environments, and runtime harnesses.
- **[When the World Is the Test Suite](https://arxiv.org/abs/2611.22291)** — *When the World Is the Test Suite: Agentic Intelligence for the Physical World* *(Nov 2026)*. Surveys coding agents that author, test, and repair programs for robots, automated laboratories, and industrial controllers.
- **[Multimodal Embodied Agents](https://arxiv.org/abs/2610.30108)** — *Multimodal Embodied Agents: A Unified Capability-centric Perspective from Computer-Use to Robot-Use* *(Oct 2026)*. Compares computer-use and robot-use agents across five core capabilities: perceive, anticipate, plan, act, and verify.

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

- **[Fast-RUA](https://arxiv.org/abs/2612.06021)** — *Fast-RUA: Post-Training a Real-Time Robot-Use Agent* *(Dec 2026)*. Post-trains a robot-use agent to reduce control latency for real-time closed-loop execution.
- **[ANCHOR](https://arxiv.org/abs/2612.02981)** — *ANCHOR: An Executive Runtime Harness for Zero-Shot Vision-Language Navigation and Mobile Manipulation* *(Dec 2026)*. Decouples high-level semantic reasoning from embodiment-specific motor control via an executive runtime harness for zero-shot navigation and mobile manipulation.
- **[Neso](https://arxiv.org/abs/2612.02557)** — *Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning* *(Dec 2026)*. Applies reinforcement learning to unlock embodied robot-use control capabilities inside general-purpose LLMs.
- **[Harness²](https://arxiv.org/abs/2611.41846)** — *Harness²: Building Robotic Harnesses with a VLM Harness for Fine-Grained Manipulation* *(Nov 2026)*. Uses a meta-level VLM harness to construct and refine specialized robotic harnesses for millimeter-precision, contact-rich manipulation.
- **[X-Harness / Toward Agentic Robotics](https://arxiv.org/abs/2611.34778)** — *Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents* *(Nov 2026)*. Large-scale controlled study measuring how harness design choices affect performance across models, VLAs, and world-model baselines.
- **[Training Reasoning Models in Simulation to Natively Use Real Robots](https://arxiv.org/abs/2611.18562)** *(Nov 2026)* — Trains open reasoning models in simulation to natively operate physical robots as robot-use agents without relying on proprietary frontier models.
- **[Reins](https://arxiv.org/abs/2611.16632)** — *Reins: Frontier Multimodal Models Driving Real Robot Arms on Long-Horizon Tasks, Zero-Shot* *(Nov 2026)*. Introduces an embodied harness enabling frontier multimodal models to drive real robot arms through long-horizon, contact-rich tasks zero-shot.
- **[JustRUA](https://arxiv.org/abs/2611.16009)** — *JustRUA: A Controlled Study of GPT-6 Robot-Use Agents* *(Nov 2026)*. Controlled ablation study separating base model capability from harness scaffolding in GPT-6 robot-use agents.
- **[AMP1 / On Agentic Manipulation Policies](https://arxiv.org/abs/2611.09892)** — *On Agentic Manipulation Policies* *(Nov 2026)*. Formulates and empirically analyzes agentic manipulation policies compared against monolithic visuomotor baselines.
- **[Democratizing Robot-Use Agents](https://arxiv.org/abs/2611.01560)** — *Democratizing Robot-Use Agents: A Unified Harness with Open Models* *(Nov 2026)*. Evaluates a unified open harness enabling open-weight models to operate as robot-use agents.
- **[OpenRUA](https://arxiv.org/abs/2610.02459)** — *OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies* *(Oct 2026)*. Evaluates open robot-use agents acting directly as zero-shot visuomotor policies without task-specific robot retraining.
- **[Robo-Harness K1](https://arxiv.org/abs/2609.29389)** — *Robo-Harness K1: Harnessing Robot-Use Agents via Perception Augmentation* *(Sep 2026)*. Augments robot-use agents with structured visual and geometric perception tools inside the harness.
- **[HarnessPAI](https://arxiv.org/abs/2609.29166)** — *HarnessPAI: An Evolving Harness for Physical AI* *(Sep 2026)*. Presents an evolving physical-AI harness wrapping perception, reasoning, and decision components around low-level action models.
- **[Agent as Policy](https://arxiv.org/abs/2609.12541)** — *Agent as Policy for Robotic Manipulation* *(Sep 2026)*. Casts robotic manipulation directly as an agentic decision loop invoking perception, planning, and control primitives.
- **[Show-Harness](https://arxiv.org/abs/2609.10522)** — *Show-Harness: Just a VLM Agent Can Play Robots* *(Sep 2026)*. Introduces an embodied harness allowing pretrained VLM agents to control robots via structured semantic action interfaces.
- **[Harness VLA](https://arxiv.org/abs/2607.08448)** — *Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents* *(Jul 2026)*. Wraps frozen visuomotor VLA models as callable primitives steered by a memory-guided agent for long-horizon manipulation.
- **[CARE-VLA](https://arxiv.org/abs/2612.05148)** — *CARE-VLA: Context-Aware Retrieval of Execution Experience for Agentic VLA Planning* *(Dec 2026)*. Training-free step-level experience retrieval injecting compact multimodal memory cards of prior primitive executions into agentic VLA planning.
- **[ManipISA](https://arxiv.org/abs/2612.05002)** — *Lower Cost, Better Actions: ManipISA for Open-Weight Robot Agents* *(Dec 2026)*. Introduces an instruction-set-architecture abstraction between LLM planning and monitored robot execution to cut token cost for open-weight agents.
- **[PAT](https://arxiv.org/abs/2612.04896)** — *PAT: A Local Physical Agent That Teaches Its Own VLA* *(Dec 2026)*. Local hierarchical physical agent that bootstraps and trains its own specialized VLA directly from successful orchestrator subgoals.
- **[RA-RT](https://arxiv.org/abs/2611.40946)** — *RA-RT: Robot Agents in Real Time via Learned Asynchronous Skill Scheduling* *(Nov 2026)*. Enables asynchronous skill scheduling so a 9B planner commits upcoming skills or reacts to execution reports without stalling the robot.
- **[Geometric Abstraction for Agentic Policies](https://arxiv.org/abs/2611.05058)** — *Do Agentic Policies Need to Look at Every Step? Geometric Abstraction for Reasoning and Action* *(CoRL 2026 Workshop, Nov 2026)*. Reasons over RGB-D-grounded 3D symbolic object-part abstractions instead of re-querying raw images on every control step.
- **[HexaShell](https://arxiv.org/abs/2610.23479)** — *HexaShell: A Universal Harness for Robot Coding Agents in Simulation and the Real World* *(Oct 2026)*. Thin, task-agnostic harness exposing 14 perception, motion, and state tools invoked from single Python cells per turn.
- **[Has GPT-6-Astra Achieved Embodied Intelligence?](https://arxiv.org/abs/2610.22471)** *(Team SenseNova, Oct 2026)* — Empirical evaluation of GPT-6 Astra across 12 embodied benchmarks covering tabletop manipulation, humanoids, mobile platforms, and dexterous hands.
- **[TacZero](https://arxiv.org/abs/2610.07621)** — *TacZero: Training-Free Peg Insertion Using a General-Purpose Vision-Language Model with Tactile Feedback* *(Oct 2026)*. Feeds camera views, robot state, and three-axis tactile readings to a general-purpose VLM for training-free peg insertion.
- **[PyRUA-Lean](https://arxiv.org/abs/2610.01939)** — *Fewer Tokens, Better Action: GPT-6 Astra Robot Agents with 14% Higher Success Rate but 65% Fewer Tokens* *(Oct 2026)*. Composes robot primitives and VLA skills inside self-checking Python cells, raising success from 63.1% to 71.7% while cutting tokens by 65%.
- **[RoboHarness](https://arxiv.org/abs/2607.18060)** — *RoboHarness: Memory-Driven Orchestration of Heterogeneous Robot Policies for Long-Horizon Planning* *(ECCV 2026 Workshop, Jul 2026)*. Wraps VLAs, WAMs, RL policies, and TAMP planners behind a memory-driven routing agent for long-horizon tasks.
- **[VIA](https://arxiv.org/abs/2607.11119)** — *VIA: Visual Interface Agent for Robot Control* *(Jul 2026)*. Lets off-the-shelf multimodal agents drive manipulators through a virtual visual workspace with mouse-like pixel probing tools.
- **[RHO](https://arxiv.org/abs/2606.16458)** — *RHO: Your Coding Agent is Secretly a Roboticist* *(Jun 2026)*. Uses software coding agents at development time to search over multi-file policy repositories composing perception and control primitives.
- **[RoboClaw](https://arxiv.org/abs/2603.11558)** — *RoboClaw: An Agentic Framework for Scalable Long-Horizon Robotic Tasks* *(Mar 2026)*. VLM agent collects self-resetting forward/recovery action pairs, refines policies, and sequences them for scalable long-horizon execution.

---

## Code as Policies and Programmatic Control

*Artifact: executable code or control graphs synthesized and adapted by coding agents, often running without the LLM in the inner control loop.*

- **[CaAP](https://arxiv.org/abs/2611.40563)** — *CaAP: Code as Adaptive Policies for Cold-Start Robot Manipulation* *(Nov 2026)*. Generates and adapts executable manipulation policy code online from execution feedback under cold-start settings.
- **[CaTS](https://arxiv.org/abs/2611.38632)** — *Code as Tactile Supervisor: Grounding Robot Agents with Demonstration Priors and Tactile Supervision* *(Nov 2026)*. Grounds code-generating robot agents using demonstration priors and tactile feedback for contact-rich manipulation.
- **[ACE-CaP-0](https://arxiv.org/abs/2611.16872)** — *ACE-CaP-0: Real-World Code-as-Policies in the Era of Experience* *(Nov 2026)*. Scales Code-as-Policies on physical robots by retaining structured execution experience across real-world trials.
- **[RAPID](https://arxiv.org/abs/2609.30249)** — *RAPID: Robot Agentic Programming from Demonstrations* *(Sep 2026)*. Uses coding agents to synthesize and refine structured robot programs directly from demonstrations.
- **[RACaP](https://arxiv.org/abs/2609.29394)** — *RACaP: Agentic Reasoning, Acting, and Coding as Policies for Evolvable Robot Learning* *(Sep 2026)*. Separates reusable robot code artifacts from runtime repair to reduce latency and enable evolvable learning from experience.
- **[GaP](https://arxiv.org/abs/2607.05369)** — *GaP: A Graph-as-Policy Multi-Agent Self-Learning Harness For Variational Automation Tasks* *(Jul 2026)*. Represents control logic as evolving multi-agent policy graphs for variational automation tasks.
- **[CaP-X](https://arxiv.org/abs/2603.22435)** — *CaP-X: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation* *(Mar 2026)*. Framework for benchmarking and iteratively improving coding agents on robotic manipulation stacks. *(See also: [Benchmarks and Audits](#benchmarks-and-audits).)*
- **[ALRM](https://arxiv.org/abs/2601.19510)** — *ALRM: Agentic LLM for Robotic Manipulation* *(Jan 2026)*. Combines agentic tool invocation with programmatic motion synthesis for multi-step robotic manipulation.
- **[Code as Policies](https://arxiv.org/abs/2209.07753)** — *Code as Policies: Language Model Programs for Embodied Control* *(Sep 2022)*. Demonstrated that LLMs can synthesize hierarchical, reactive robot policy code from natural language instructions. *(See also: [Foundations and Early Bridges](#foundations-and-early-bridges).)*
- **[SCAR](https://arxiv.org/abs/2612.01225)** — *SCAR: Stage-Contracted Adaptation and Refinement of Executable Code Policies for Robot Manipulation* *(Dec 2026)*. Binds manipulation skills to typed interfaces and state predicates, checking explicit stage receipts between code-policy steps.
- **[TouchMem](https://arxiv.org/abs/2612.01109)** — *TouchMem: Improving Embodied Coding Agents with Tactile Memory* *(Dec 2026)*. Equips VLM coding agents on CaP-X with a persistent tactile memory of contact features and reusable contact skills.
- **[Physical Coding for Brownfield Automation](https://arxiv.org/abs/2612.00384)** — *Physical Coding for Brownfield Laboratory Automation with Multi-Modal Agentic Mobile AI Robot* *(Nov 2026)*. Three-layer execution/tactical/cognitive framework exposing legacy brownfield lab instruments as programmable agent primitives.
- **[Atomic Policy](https://arxiv.org/abs/2611.32813)** — *Atomic Policy: Composing Atomic Manipulation Skills with Agentic Reasoning* *(Nov 2026)*. Pairs a VLM and PDDL solver to compose learned atomic skills steered via language/visual pointing and verified by a harness.
- **[Objectives as Policies](https://arxiv.org/abs/2611.18298)** — *Objectives as Policies: Vision-Language Model Cost Programs for Contact-Rich Manipulation* *(Nov 2026)*. VLMs write staged mathematical cost programs solved by sampling-based MPC and revised from digital-twin rollouts before physical deployment.
- **[FORCA](https://arxiv.org/abs/2610.31841)** — *FORCA: A Force-Aware Coding Agent for Contact-Rich Robot Manipulation* *(Oct 2026)*. Coding agent reads camera images and wrist F/T telemetry to synthesize Python programs for contact probing and force-responsive manipulation.
- **[URAI / Make Code as Policy Great Again](https://arxiv.org/abs/2609.39018)** — *Make Code as Policy Great Again: Frontier Agents Write, Call, and Evolve Robot Tools* *(Sep 2026)*. Pairs a programming agent that authors and revises robot tools with an execution agent that selects and parameterizes them.
- **[ReKep](https://arxiv.org/abs/2409.01652)** — *ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation* *(CoRL 2024, Sep 2024)*. VLMs author Python constraint functions over 3D keypoints from RGB-D, solved online by hierarchical trajectory optimization.
- **[VoxPoser](https://arxiv.org/abs/2307.05973)** — *VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models* *(CoRL 2023, Jul 2023)*. LLMs write code querying VLMs to compose 3D affordance/constraint value maps for zero-shot motion planning.

---

## Verification, Recovery, and Retention

*Artifact: a verifier, safety guardrail, trajectory diagnostician, System-1/System-2 alignment loop, skill-evolution mechanism, or agentic data-curation pipeline that establishes whether a behavior worked and retains that evidence. This remains the most load-bearing bottleneck in deploying agentic robots.*

- **[Agentic Data Curation](https://arxiv.org/abs/2612.06252)** — *Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates* *(Dec 2026)*. Uses coding agents to curate and synthesize training trajectories that train learned policies toward privileged-code success rates.
- **[Evidence-Grounded Trajectory Diagnosis for Robot Harness Improvement](https://arxiv.org/abs/2612.05648)** *(Dec 2026)* — Introduces a four-stage evidence-grounded trajectory diagnosis workflow to pinpoint why robot harness executions failed and guide targeted fixes.
- **[RoboIntervene](https://arxiv.org/abs/2612.05133)** — *RoboIntervene: A Dataset for Learning When to Step In and How to Recover Robot Policy Execution* *(Dec 2026)*. Dataset and framework for detecting VLA/WAM deviations and deciding when to intervene and how to recover execution.
- **[InSync](https://arxiv.org/abs/2612.04415)** — *InSync: Aligning System 1 and System 2 in Agentic Robotics via Reinforcement Learning* *(Dec 2026)*. Aligns slow deliberative reasoning (System 2) with fast visuomotor execution (System 1) via reinforcement learning.
- **[GigaEvo-Robotics](https://arxiv.org/abs/2612.02290)** — *GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots* *(Dec 2026)*. Converts failed rollouts into verified, reusable skills across simulation and real-world long-horizon tasks.
- **[RoboVerify](https://arxiv.org/abs/2611.40769)** — *RoboVerify: A Self-Verification Framework for Agentic Robotics* *(Nov 2026)*. Introduces automated self-verification loops so robot agents detect, diagnose, and recover from execution failures.
- **[Task-Level Experience Distillation](https://arxiv.org/abs/2611.16246)** — *What Can a VLA Learn from the Agent That Calls It? Task-Level Experience Distillation for Embodied Navigation* *(Nov 2026)*. Distills recovery and task-level experience from a supervising agent back into the underlying VLA policy.
- **[LEASH](https://arxiv.org/abs/2611.14115)** — *LEASH: Stay Safe in Agentic Robotics* *(Nov 2026)*. Introduces runtime safety constraints and guardrails for foundation-model-driven agentic robot control.
- **[SEAR](https://arxiv.org/abs/2610.18792)** — *SEAR: Self-Evolving Agentic Robotics* *(Oct 2026)*. Framework in which robot agents write control code, test it, and retain verified behaviors as persistent skills and memories for subsequent tasks.
- **[ASPIRE](https://arxiv.org/abs/2607.00272)** — *ASPIRE: Agentic /Skills Discovery for Robotics* *(Jul 2026)*. Autonomously discovers, verifies, and retains reusable `/skills` libraries for robotic manipulation.
- **[ENPIRE](https://arxiv.org/abs/2606.19980)** — *ENPIRE: Agentic Robot Policy Self-Improvement in the Real World* *(Jun 2026)*. Enables real-world iterative policy self-improvement through autonomous agentic experimentation and feedback loops.
- **[Agentic Hill Climbing](https://arxiv.org/abs/2612.05579)** — *Agentic Hill Climbing: Test-Time Policy Optimization for Robot Learning* *(Dec 2026)*. Uses an agentic harness to build a local simulator and iteratively search for verified corrections to foundation-policy failures.
- **[ActiveMoMa](https://arxiv.org/abs/2612.03729)** — *ActiveMoMa: Distilling Verified Active Recovery for Efficient Agentic Mobile Manipulation* *(Dec 2026)*. Distills executed, outcome-verified recovery trajectories into an 8B mobile-manipulation student deciding when to retry or replan.
- **[EmbodiEvo](https://arxiv.org/abs/2612.03276)** — *EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents* *(Dec 2026)*. Stores execution experiences and dependencies in a graph, composing and revising them across new tasks from real outcomes.
- **[Know When to Escalate (CARE)](https://arxiv.org/abs/2610.30587)** — *Know When to Escalate: Critic-Guided Adaptive Execution for Cloud-Local Embodied Agents* *(Oct 2026)*. Runs a fast local agent by default and uses a lightweight critic to escalate to a cloud model only when execution looks unreliable.
- **[RoboRSI](https://arxiv.org/abs/2610.12424)** — *RoboRSI: Stable, Efficient, and Reusable Robot Self-Evolution in Complex Real-World Environments* *(Oct 2026)*. Structures robot code into compound, atomic, and base skills and selectively repairs only the failing branch.
- **[Zetta ζ](https://arxiv.org/abs/2608.16590)** — *Zetta ζ: An Efficient Closed-Loop Embodied Harness for Self-Evolving Physical Intelligence* *(Aug 2026)*. Evolves code-based critics and recovery skills online around a frozen base policy across three multi-timescale loops.

---

## Benchmarks and Audits

*Artifact: an evaluation suite, procedural task generator, scaling study, or deployment/safety audit. Note: aggregate scores are **not** directly comparable across benchmarks unless task definitions, denominators, and trial counts are explicitly matched.*

- **[OpenCaP Audit](https://arxiv.org/abs/2612.02930)** — *What Does the Success Rate Hide? Auditing Open-Weight Code-as-Policy Benchmarks for Deployment* *(Dec 2026)*. Audits open-weight Code-as-Policy benchmarks to surface reliability, safety, and deployment failures obscured by headline success rates.
- **[RoboEscape](https://arxiv.org/abs/2612.02012)** — *RoboEscape: Generating Verifiable Escape Rooms for Long-Horizon Robot-Use Agents* *(Dec 2026)*. Procedurally generates verifiable multi-stage escape-room environments to evaluate long-horizon reasoning and recovery in robot-use agents.
- **[When Coding Agents Get Arms](https://arxiv.org/abs/2611.11438)** — *When Coding Agents Get Arms: Safety Risks Across the Digital-Physical Boundary* *(Nov 2026)*. Audits physical safety risks introduced when zero-shot coding agents directly command real robot arms.
- **[RoboARCade](https://arxiv.org/abs/2611.08209)** — *RoboARCade: Benchmarking Agentic Robot Control* *(Nov 2026)*. Benchmark of long-horizon manipulation tasks designed to evaluate agents acting directly as robot policies.
- **[RoboColosseum](https://arxiv.org/abs/2611.02497)** — *RoboColosseum: Evaluating Physical Intelligence at Scale In-The-Wild* *(Nov 2026)*. Distributed real-world evaluation protocol for reproducible in-the-wild comparison of general-purpose robot policies across embodiments.
- **[RobotAgentBench](https://arxiv.org/abs/2610.34649)** — *RobotAgentBench: Towards Open-world Robot Autonomy* *(Oct 2026)*. Evaluates open-world autonomy requirements beyond fixed short-horizon visuomotor manipulation.
- **[PhysRSI-eval](https://arxiv.org/abs/2610.26848)** — *Where is Physical RSI capability from? An Observational Scaling Law of LLM-as-policy* *(Oct 2026)*. Introduces a five-axis evaluation suite quantifying physical recursive self-improvement and scaling laws for LLM-as-policy agents.
- **[RobotWorld](https://arxiv.org/abs/2610.10409)** — *RobotWorld: Benchmarking Multimodal Agents for Robot Use Across Diverse Tasks and Embodiments* *(Oct 2026)*. Benchmarks multimodal tool-using and code-writing agents across diverse robot embodiments and physical tasks.
- **[Embodied Agent Arena](https://arxiv.org/abs/2610.00854)** — *Are Frontier VLM Agents Ready to Be Robot Generalists? An Empirical Study with the Embodied Agent Arena* *(Oct 2026)*. Empirical benchmark evaluating ten frontier VLM agents on scene interpretation, execution, and full task-condition satisfaction.
- **[LIBERO-Agent](https://arxiv.org/abs/2609.39507)** — *LIBERO-Agent: Evaluating General-Purpose Agents for Direct Embodied Manipulation* *(Sep 2026)*. Evaluates whether planning, tool use, and feedback-driven revision in general-purpose agents transfer to direct embodied manipulation.
- *See also:* **CaP-X** (coding-agent manipulation benchmark in [Code as Policies](#code-as-policies-and-programmatic-control)) and **SWE-bench** (execution-verified software benchmark in [`AI4SE.md`](AI4SE.md)).

---

## World Models and World Action Models

*Artifact: a predictive model that forecasts future physical observations/states and/or jointly generates video rollouts and robot actions — distinct from pure policies because predictive dynamics provide a built-in forward check.*

- **[DreamZero](https://arxiv.org/abs/2602.15922)** — *World Action Models are Zero-shot Policies* *(Feb 2026)*. Demonstrates joint video-and-action World Action Models acting as zero-shot manipulation policies.
- **[Genie Envisioner](https://arxiv.org/abs/2508.05635)** — *Genie Envisioner: A Unified World Foundation Platform for Robotic Manipulation* *(Aug 2025)*. Unifies video world modeling, policy learning, and closed-loop neural evaluation for robotic manipulation.
- **[DreamGen](https://arxiv.org/abs/2505.12705)** — *DreamGen: Unlocking Generalization in Robot Learning through Video World Models* *(May 2025)*. Synthesizes neural robot trajectories via video world models to generalize policies to novel tasks and scenes.
- **[GR-1](https://arxiv.org/abs/2312.13139)** — *Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation* *(Dec 2023)*. Transfers large-scale generative video pretraining to multi-task visual robotic manipulation.
- **[AW-0: Agentic World Action Models](https://arxiv.org/abs/2610.30136)** — *Agentic World Action Models* *(Oct 2026)*. Jointly generates executable skill code, future video predictions, and motor actions in one mixture-of-transformers.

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
- **[Gemini Robotics 1.5](https://arxiv.org/abs/2510.03342)** — *Gemini Robotics 1.5: Pushing the Frontier of Generalist Robots with Advanced Embodied Reasoning, Thinking, and Motion Transfer* *(Oct 2025)*. Multi-embodiment VLA with motion transfer paired with an embodied reasoning model.
- **[Hi Robot](https://arxiv.org/abs/2502.19417)** — *Hi Robot: Open-Ended Instruction Following with Hierarchical Vision-Language-Action Models* *(ICML 2025, Feb 2025)*. High-level VLM interprets complex user prompts and live feedback to direct a low-level visuomotor VLA.

---

## Foundations and Early Bridges

*Artifact: pre-2023 / early-2023 bridges establishing that language and multimodal models can select, sequence, ground, or revise robotic behaviors.*

- **[PaLM-E](https://arxiv.org/abs/2303.03378)** — *PaLM-E: An Embodied Multimodal Language Model* *(Mar 2023)*. Injects continuous visual and sensor embeddings directly into an LLM for embodied planning and reasoning.
- **[Inner Monologue](https://arxiv.org/abs/2207.05608)** — *Inner Monologue: Embodied Reasoning through Planning with Language Models* *(Jul 2022)*. Closes the planning loop by feeding scene descriptions, success detectors, and human feedback back into an LLM planner.
- **[SayCan](https://arxiv.org/abs/2204.01691)** — *Do As I Can, Not As I Say: Grounding Language in Robotic Affordances* *(Apr 2022)*. Grounds LLM task proposals with learned value functions estimating physical skill affordances.
- **[Zero-Shot Planners](https://arxiv.org/abs/2201.07207)** — *Language Models as Zero-Shot Planners: Extracting Actionable Knowledge for Embodied Agents* *(Jan 2022)*. Translates high-level instructions into admissible action sequences using pretrained language models.
- *See also:* **Code as Policies** (2022) in [Code as Policies and Programmatic Control](#code-as-policies-and-programmatic-control).
- **[ProgPrompt](https://arxiv.org/abs/2209.11302)** — *ProgPrompt: Generating Situated Robot Task Plans using Large Language Models* *(ICRA 2023, Sep 2022)*. Prompts LLMs with programmatic environment assertions and available action APIs to generate situated robot task plans.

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
