# Awesome Agentic Robotics [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](http://creativecommons.org/publicdomain/zero/1.0/) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **Robotics is going into an agentic phase** — moving beyond monolithic, data-hungry end-to-end policies toward closed-loop, tool-using, self-verifying systems where AI for Software Engineering (**AI4SE**) converges with AI for Robotics (**AI4R**) to form **AI4SE4R**.

Instead of relying solely on ever-larger teleoperation datasets to learn every long-horizon behavior from scratch, modern agentic robotics wraps frontier reasoning, vision-language, and coding models inside structured **robot-use harnesses**: perception augmentation, skill libraries, executable code generation, self-verification loops, and evolutionary memory sitting atop visuomotor (VLA / diffusion / flow) and world-model substrates. This repository curates the foundational papers, 2026 agentic-robotics breakthroughs, CoRL workshops, and research talks defining this transition.

---

## Contents

- [Tutorials, Taxonomies, and Overviews](#tutorials-taxonomies-and-overviews)
- [Robot-Use Agents and Embodied Harnesses](#robot-use-agents-and-embodied-harnesses)
- [Code as Policies and Programmatic Control](#code-as-policies-and-programmatic-control)
- [Self-Verification, Skill Evolution, and Data Curation](#self-verification-skill-evolution-and-data-curation)
- [Vision-Language-Action and Visuomotor Policy Foundations](#vision-language-action-and-visuomotor-policy-foundations)
- [World Models and World Action Models](#world-models-and-world-action-models)
- [Early Embodied LLM Planning and Reasoning](#early-embodied-llm-planning-and-reasoning)
- [AI4SE Roots: Coding Agents, Interfaces, and Benchmarks](#ai4se-roots-coding-agents-interfaces-and-benchmarks)
- [YouTube Videos, CoRL Workshops, and Talks](#youtube-videos-corl-workshops-and-talks)
- [Contributing](#contributing)
- [Citation and License](#citation-and-license)

---

## Tutorials, Taxonomies, and Overviews

*Foundational tutorials, systematic taxonomies, and large-scale empirical studies that map the architecture of agentic robotics across acting, building, and evolving.*

- **[Agentic Policies: A Tutorial](https://arxiv.org/abs/2612.06301)** *(Dec 2026)* — End-to-end tutorial formalizing agentic policies, harness abstractions, tool interfaces, and open research problems in robot control.
- **[RoboAgentLab](https://arxiv.org/abs/2611.39431)** — *RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving* *(Nov 2026)*. Introduces a unified three-axis taxonomy (Acting, Building, Evolving) and an open platform for studying agentic robot systems.
- **[Toward Agentic Robotics](https://arxiv.org/abs/2611.34778)** — *Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents* *(Nov 2026)*. Large-scale controlled evaluation showing how harness design choices drive performance across models, VLAs, and world-model baselines.
- **[On Agentic Manipulation Policies](https://arxiv.org/abs/2611.09892)** *(Nov 2026)* — Conceptual and empirical analysis of agentic manipulation policies, comparing structured tool-use loops against monolithic visuomotor policies.

---

## Robot-Use Agents and Embodied Harnesses

*Systems that treat frontier vision-language and reasoning models as zero-shot or RL-post-trained Robot-Use Agents (RUAs), wrapped in structured perception, tool-use, and real-time execution harnesses.*

- **[Fast-RUA](https://arxiv.org/abs/2612.06021)** — *Fast-RUA: Post-Training a Real-Time Robot-Use Agent* *(Dec 2026)*. Addresses latency bottlenecks in agentic control via targeted post-training for real-time closed-loop robot execution.
- **[Neso](https://arxiv.org/abs/2612.02557)** — *Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning* *(Dec 2026)*. Uses sample-efficient reinforcement learning to unlock embodied robot-use capabilities inside general-purpose LLMs.
- **[JustRUA](https://arxiv.org/abs/2611.16009)** — *JustRUA: A Controlled Study of GPT-6 Robot-Use Agents* *(Nov 2026)*. Controlled ablation study isolating model capability versus harness scaffolding for frontier GPT-6 robot-use agents.
- **[Democratizing Robot-Use Agents](https://arxiv.org/abs/2611.01560)** — *Democratizing Robot-Use Agents: A Unified Harness with Open Models* *(Nov 2026)*. Demonstrates that a unified, well-engineered open harness unlocks strong robot-use performance from open-weight models.
- **[OpenRUA](https://arxiv.org/abs/2610.02459)** — *OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies* *(Oct 2026)*. Shows how open robot-use agents act directly as zero-shot visuomotor policies without task-specific robot retraining.
- **[Robo-Harness K1](https://arxiv.org/abs/2609.29389)** — *Robo-Harness K1: Harnessing Robot-Use Agents via Perception Augmentation* *(Sep 2026)*. Equips robot-use agents with structured visual and geometric perception augmentations to boost spatial precision.
- **[Agent as Policy](https://arxiv.org/abs/2609.12541)** — *Agent as Policy for Robotic Manipulation* *(Sep 2026)*. Formulates robotic manipulation directly as an agentic decision loop invoking perception, planning, and control primitives.

---

## Code as Policies and Programmatic Control

*Methods where coding agents synthesize, compose, audit, and adapt executable control programs, policy graphs, and tactile-grounded scripts for physical manipulation.*

- **[OpenCaP Audit](https://arxiv.org/abs/2612.02930)** — *What Does the Success Rate Hide? Auditing Open-Weight Code-as-Policy Benchmarks for Deployment* *(Dec 2026)*. Audits open-weight Code-as-Policies benchmarks to expose safety, reliability, and deployment gaps hidden behind aggregate success rates.
- **[CaAP](https://arxiv.org/abs/2611.40563)** — *CaAP: Code as Adaptive Policies for Cold-Start Robot Manipulation* *(Nov 2026)*. Enables cold-start robotic manipulation by generating and iteratively adapting policy code online from execution feedback.
- **[CaTS](https://arxiv.org/abs/2611.38632)** — *Code as Tactile Supervisor: Grounding Robot Agents with Demonstration Priors and Tactile Supervision* *(Nov 2026)*. Bridges programmatic code policies with demonstration priors and tactile feedback for contact-rich manipulation.
- **[ACE-CaP-0](https://arxiv.org/abs/2611.16872)** — *ACE-CaP-0: Real-World Code-as-Policies in the Era of Experience* *(Nov 2026)*. Scales Code-as-Policies on real hardware by accumulating structured execution experience across deployments.
- **[GaP](https://arxiv.org/abs/2607.05369)** — *GaP: A Graph-as-Policy Multi-Agent Self-Learning Harness For Variational Automation Tasks* *(Jul 2026)*. Represents robot control logic as evolving multi-agent policy graphs tailored for high-mix automation tasks.
- **[CaP-X](https://arxiv.org/abs/2603.22435)** — *CaP-X: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation* *(Mar 2026)*. Standardized benchmark and iterative improvement framework specifically for coding agents controlling manipulation stacks.
- **[ALRM](https://arxiv.org/abs/2601.19510)** — *ALRM: Agentic LLM for Robotic Manipulation* *(Jan 2026)*. Combines agentic tool calling with programmatic motion synthesis for multi-step robotic manipulation.
- **[Code as Policies](https://arxiv.org/abs/2209.07753)** — *Code as Policies: Language Model Programs for Embodied Control* *(Sep 2022)*. Seminal paper showing LLMs can write hierarchical, reactive robot policy code directly from natural language instructions.

---

## Self-Verification, Skill Evolution, and Data Curation

*Closed-loop verification, System-1/System-2 alignment, evolutionary skill discovery, verifiable long-horizon benchmarks, and coding-agent-driven data pipelines that turn failures into reusable competence.*

- **[Agentic Data Curation](https://arxiv.org/abs/2612.06252)** — *Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates* *(Dec 2026)*. Uses autonomous coding agents to curate, filter, and synthesize training trajectories that push learned policies to privileged-code performance.
- **[InSync](https://arxiv.org/abs/2612.04415)** — *InSync: Aligning System 1 and System 2 in Agentic Robotics via Reinforcement Learning* *(Dec 2026)*. Jointly aligns slow deliberative reasoning (System 2) with fast visuomotor execution (System 1) through reinforcement learning.
- **[GigaEvo-Robotics](https://arxiv.org/abs/2612.02290)** — *GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots* *(Dec 2026)*. Evolves failed robot rollouts into verified, reusable skills across both simulation and real-world long-horizon tasks.
- **[RoboEscape](https://arxiv.org/abs/2612.02012)** — *RoboEscape: Generating Verifiable Escape Rooms for Long-Horizon Robot-Use Agents* *(Dec 2026)*. Procedurally generates verifiable, multi-stage escape-room benchmarks to stress-test long-horizon reasoning and recovery in RUAs.
- **[RoboVerify](https://arxiv.org/abs/2611.40769)** — *RoboVerify: A Self-Verification Framework for Agentic Robotics* *(Nov 2026)*. Introduces automated self-verification and failure detection loops so robot agents can catch, diagnose, and recover from execution errors.
- **[ASPIRE](https://arxiv.org/abs/2607.00272)** — *ASPIRE: Agentic /Skills Discovery for Robotics* *(Jul 2026)*. Discovers, packages, and reuses modular `/skills` libraries autonomously through agentic exploration and verification.

---

## Vision-Language-Action and Visuomotor Policy Foundations

*Generalist visuomotor policies, diffusion and flow-matching action experts, and large-scale cross-embodiment datasets that serve as the low-level motor substrate beneath agentic orchestration.*

- **[π*₀.₆ / RECAP](https://arxiv.org/abs/2511.14759)** — *π\*₀.₆: a VLA That Learns From Experience* *(Nov 2025)* [[Blog](https://www.pi.website/blog/pistar06)]. Uses RL with experience and corrective feedback (RECAP) to improve generalist VLA reliability on real-world long-horizon tasks.
- **[π₀.₅](https://arxiv.org/abs/2504.16054)** — *π₀.₅: a Vision-Language-Action Model with Open-World Generalization* *(Apr 2025)*. Co-trains on heterogeneous robot and web data to achieve open-world generalization in unseen homes and environments.
- **[π₀](https://arxiv.org/abs/2410.24164)** — *π₀: A Vision-Language-Action Flow Model for General Robot Control* *(Oct 2024)*. Pairs a pretrained VLM backbone with a continuous flow-matching action expert for high-frequency dexterous control.
- **[OpenVLA](https://arxiv.org/abs/2406.09246)** — *OpenVLA: An Open-Source Vision-Language-Action Model* *(Jun 2024)*. Open 7B-parameter VLA trained on 970k real-world episodes, setting a widely adopted open baseline.
- **[Octo](https://arxiv.org/abs/2405.12213)** — *Octo: An Open-Source Generalist Robot Policy* *(May 2024)*. Open transformer diffusion policy trained across diverse robots and adaptable to new sensors and action spaces.
- **[DROID](https://arxiv.org/abs/2403.12945)** — *DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset* *(Mar 2024)*. 76k in-the-wild manipulation trajectories across 564 scenes enabling broader real-world policy generalization.
- **[Open X-Embodiment / RT-X](https://arxiv.org/abs/2310.08864)** — *Open X-Embodiment: Robotic Learning Datasets and RT-X Models* *(Oct 2023)*. Community-scale dataset spanning 22 robot embodiments demonstrating positive cross-embodiment transfer.
- **[RT-2](https://arxiv.org/abs/2307.15818)** — *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control* *(Jul 2023)*. Coined the VLA paradigm by tokenizing robot actions directly inside web-scale vision-language models.
- **[ALOHA / ACT](https://arxiv.org/abs/2304.13705)** — *Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware* *(Apr 2023)*. Introduced Action Chunking with Transformers (ACT) and accessible low-cost bimanual teleoperation hardware.
- **[Diffusion Policy](https://arxiv.org/abs/2303.04137)** — *Diffusion Policy: Visuomotor Policy Learning via Action Diffusion* *(Mar 2023)*. Formulated visuomotor control as conditional action-sequence denoising, capturing multimodal trajectories cleanly.
- **[RT-1](https://arxiv.org/abs/2212.06817)** — *RT-1: Robotics Transformer for Real-World Control at Scale* *(Dec 2022)*. Demonstrated multi-task real-world robot scaling with a tokenized vision-language transformer policy.
- **[Flow Matching](https://arxiv.org/abs/2210.02747)** — *Flow Matching for Generative Modeling* *(Oct 2022)*. Mathematical foundation powering fast, continuous action-expert heads in modern VLAs such as π₀ and π₀.₅.
- **[CLIPort](https://arxiv.org/abs/2109.12098)** — *CLIPort: What and Where Pathways for Robotic Manipulation* *(Sep 2021)*. Combined semantic CLIP features ("what") with spatial Transporter networks ("where") for language-conditioned manipulation.

---

## World Models and World Action Models

*Predictive video and dynamics models that simulate physical consequences, synthesize rollouts for policy training, or jointly predict future observations and robot actions.*

- **[DreamZero](https://arxiv.org/abs/2602.15922)** — *World Action Models are Zero-shot Policies* *(Feb 2026)*. Shows that joint video-and-action World Action Models (WAMs) unlock strong zero-shot generalization across unseen manipulation tasks.
- **[Genie Envisioner](https://arxiv.org/abs/2508.05635)** — *Genie Envisioner: A Unified World Foundation Platform for Robotic Manipulation* *(Aug 2025)*. Unified video world-foundation platform combining policy learning, closed-loop evaluation, and neural simulation.
- **[DreamGen](https://arxiv.org/abs/2505.12705)** — *DreamGen: Unlocking Generalization in Robot Learning through Video World Models* *(May 2025)*. Generates synthetic neural robot trajectories from video world models to teach new behaviors and environments.
- **[GR-1](https://arxiv.org/abs/2312.13139)** — *Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation* *(Dec 2023)*. Demonstrated that large-scale generative video pretraining transfers effectively to multi-task visual manipulation.

---

## Early Embodied LLM Planning and Reasoning

*The first wave of language-grounded planners and embodied multimodal models that bridged web knowledge, physical affordances, and closed-loop feedback prior to modern agent harnesses.*

- **[PaLM-E](https://arxiv.org/abs/2303.03378)** — *PaLM-E: An Embodied Multimodal Language Model* *(Mar 2023)*. Injected continuous sensor and visual observations directly into a large language model for embodied reasoning and planning.
- **[Inner Monologue](https://arxiv.org/abs/2207.05608)** — *Inner Monologue: Embodied Reasoning through Planning with Language Models* *(Jul 2022)*. Closed the planning loop by feeding scene descriptions, success detectors, and human feedback back into an LLM planner.
- **[SayCan](https://arxiv.org/abs/2204.01691)** — *Do As I Can, Not As I Say: Grounding Language in Robotic Affordances* *(Apr 2022)*. Grounded LLM step proposals using learned value functions representing physical skill affordances.
- **[Zero-Shot Planners](https://arxiv.org/abs/2201.07207)** — *Language Models as Zero-Shot Planners: Extracting Actionable Knowledge for Embodied Agents* *(Jan 2022)*. Showed pretrained LLMs can decompose high-level goals into admissible action plans without task-specific training.

---

## AI4SE Roots: Coding Agents, Interfaces, and Benchmarks

*Software-engineering breakthroughs in retrieval, ReAct loops, Agent-Computer Interfaces (ACIs), and verifiable execution benchmarks that directly inspired today's robot-use harnesses and AI4SE4R workflows.*

- **[OpenHands](https://arxiv.org/abs/2407.16741)** — *OpenHands: An Open Platform for AI Software Developers as Generalist Agents* *(Jul 2024)*. Open event-stream architecture and sandboxed execution platform for generalist coding and tool-use agents.
- **[SWE-agent](https://arxiv.org/abs/2405.15793)** — *SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering* *(May 2024)*. Introduced the Agent-Computer Interface (ACI) insight — proving that interface/harness design is as decisive as model weights.
- **[SWE-bench](https://arxiv.org/abs/2310.06770)** — *SWE-bench: Can Language Models Resolve Real-World GitHub Issues?* *(Oct 2023)*. Execution-verified benchmark for real-world repository issue resolution that catalyzed modern coding-agent research.
- **[AutoGen](https://arxiv.org/abs/2308.08155)** — *AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation* *(Aug 2023)*. Multi-agent conversational and tool-execution orchestration framework with human-in-the-loop patterns.
- **[RepoCoder](https://arxiv.org/abs/2303.12570)** — *RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation* *(Mar 2023)*. Iterative retrieval-generation loop across repository context, foreshadowing skill-library retrieval in robotics.
- **[ReAct](https://arxiv.org/abs/2210.03629)** — *ReAct: Synergizing Reasoning and Acting in Language Models* *(Oct 2022)*. Foundational interleaved Thought–Action–Observation loop underlying modern coding and robot-use agents.
- **[Codex / HumanEval](https://arxiv.org/abs/2107.03374)** — *Evaluating Large Language Models Trained on Code* *(Jul 2021)*. Established functional unit-test pass@k evaluation for code-generating language models.
- **[RAG](https://arxiv.org/abs/2005.11401)** — *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks* *(May 2020)*. Non-parametric memory retrieval combined with generative models — a core pattern in agentic experience memory.

---

## YouTube Videos, CoRL Workshops, and Talks

*Curated CoRL conference sessions, workshops, university seminars, and technical deep dives on agentic robotics, world models, VLAs, and embodied harnesses.*

### CoRL Workshops and Conference Recordings

- **[CoRL 2026 — World Models for Optimus (Patrick Cho, Austin)](https://www.youtube.com/watch?v=OANME3g4QZ4)** — CoRL 2026 presentation showcasing robot navigation and control rollouts generated by a world model with a policy in the loop.
- **[CoRL 2025 — Conference Livestream (Day 3)](https://www.youtube.com/watch?v=9lzFVQoc4Do)** *(Conference on Robot Learning)* — Full session covering omni-perception, unified force/position control, skill discovery, and panels on *Control vs. Learning* and *Humanoids & Data*.
- **[CoRL 2024 MRM-D Workshop — Christian Gehring: Real-World Perspective on Mastering Robot Manipulation](https://www.youtube.com/watch?v=ZIzFwthEDOI)** *(Learning Systems and Robotics Lab)* — Talk from the CoRL 2024 Workshop on *Mastering Robot Manipulation in a World of Abundant Data*.
- **[CoRL 2024 — 3D-ViTac: Learning Fine-Grained Manipulation with Visuo-Tactile Sensing](https://www.youtube.com/watch?v=ZN3mHMNZC7Q)** — CoRL 2024 presentation on combining dense tactile sensing with visuomotor diffusion policies for dexterous manipulation.
- **[CoRL 2026 Review Playlist (sudoremove Podcast)](https://www.youtube.com/playlist?list=PLLYXs4EFjbmlC86qaN9FXSK7ib0y3h3jN)** — Field review covering how LLMs, agentic control, and frontier models reshaped CoRL 2026.

### CoRL 2026 Workshop Hubs

- **[CoRL 2026 Official Workshops & Tutorials](https://2026.corl.org/contributions/call-for-workshops)** — Official CoRL 2026 Austin workshops and tutorials portal.
- **[LEAP 2026 — 4th CoRL Workshop on Learning Effective Abstractions for Planning](https://leap-workshop.github.io/)** — CoRL 2026 workshop focused on abstractions, skills, and planning interfaces for long-horizon robotics.
- **[Scaling H2R @ CoRL 2026 — Scaling Laws and Diversity in Human-to-Robot](https://scaling-h2r-corl.github.io/)** — CoRL 2026 workshop examining human-to-robot transfer, data diversity, and scaling laws.
- **[CoRL 2026 Workshop Index](https://aiworkshoptracker.com/conference/corl/2026/)** — Directory of all 28 CoRL 2026 workshops (including *Continually Self-Improving Robots*, *Oopsie Workshop*, and *EEAI*).

### Research Seminars and Deep-Dive Talks

- **[Robots That Predict the Future: Dyna-2 & Physical AI — Jason Ma (Dyna Robotics)](https://www.youtube.com/watch?v=BHiYomkfoGQ)** *(Latent Space)* — Deep dive on world-action models, agentic harnesses for hour-long physical workflows, and coding agents for robotics simulation.
- **[Princeton Robotics Seminar — Prof. Yunzhu Li (Columbia, Mar 2026)](https://www.youtube.com/watch?v=YizT9fKHrtY)** — *Scaling Robotic Manipulation via Structured World Models and Tactile Sensing*.
- **[Fall 2025 GRASP SFI — Suraj Nair (Physical Intelligence)](https://www.youtube.com/watch?v=wz1QzZY4Iaw)** — Architecture design, data scaling, and open research challenges in Vision-Language-Action foundation models.
- **[Training General Robots for Any Task — Karol Hausman & Tobi Springenberg (Physical Intelligence)](https://www.youtube.com/watch?v=OJCT-HGxPjk)** *(Sequoia Capital)* — Behind the scenes of π₀, π*₀.₆, and overcoming robotics' intelligence bottleneck.
- **[π₀: A Foundation Model for Robotics — Sergey Levine](https://www.youtube.com/watch?v=5mY71rGXAkM)** *(TWIML AI Podcast)* — Pretraining and post-training recipes pairing VLMs with flow-matching action experts.
- **[Learning, Reasoning, and Planning with Neuro-Symbolic Concepts — Jiayuan Mao (MIT)](https://www.youtube.com/watch?v=g3-uFiCQ_KI)** *(Paul G. Allen School)* — Neuro-symbolic planning and embodied reasoning (CoRL Language & Robot Learning context).
- **[Stanford Seminar — Modeling Humans for Humanoid Robots (Xiaolong Wang, UCSD)](https://www.youtube.com/watch?v=uQ-5BryUNv8)** *(Stanford Online)* — Connecting human-level VLA reasoning with low-level dexterous and whole-body robot skills.
- **[Can We Control Robots Zero-Shot? Unpacking Show-Harness](https://www.youtube.com/watch?v=Mjz0Ikua8Xk)** — Walkthrough of embodied harness design enabling VLM agents to control robots zero-shot.
- **[Prime Agent: Self-Improving RLM Harness — Seth Karten (Prime Intellect)](https://www.youtube.com/watch?v=IBf6bdqHgTU)** — Discussion on continual harnesses, persistent state, tools, and recursive subagent orchestration.
- **[新一代 LLM 正在解锁 Robot-Use Agents：通用模型如何改写机器人控制 (ZH)](https://www.youtube.com/watch?v=k6kNSQI3_zM)** — Chinese deep-dive tracing RT-2 and Code as Policies to modern robot-use agents, skill libraries, and latency challenges.

---

## Contributing

Contributions are warmly welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. In short:

- Place new papers in **reverse chronological order** within the most relevant category.
- Include the paper title, arXiv / venue link, publication month & year, and a concise one-line takeaway.
- Verify that all paper, code, and YouTube links resolve cleanly before submitting.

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
