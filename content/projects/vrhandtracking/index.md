---
title: "Ingenuity Labs: Characterizing VR Headset Performance with Cobots"
date: 2024-08-23
summary: "Using a KUKA cobot as a tool for designing repeatable hand-tracking experiments"
description: "Using a KUKA cobot as a tool for designing repeatable hand-tracking experiments"
tags: ["welcome", "new", "about", "first"]
homepage_featured: true
featured_rank: 6
featured_short_title: "VR Hand Tracking Characterization"
overview_video: "2NqtY9_W_Hs"
featured_summary: "Used a KUKA cobot, motion capture, and a 3D-printed anthropomorphic hand to evaluate VR headset tracking accuracy for research."
featured_result: "Work contributed to an IEEE VR 2025 publication"
featured_tags: ["KUKA", "Motion Capture", "Research", "Testing", "VR"]
card_highlights:
  - "Built repeatable VR hand-tracking experiments around a 7-DOF KUKA cobot."
  - "Combined motion capture with a 3D-printed hand to establish sub-millimeter ground truth."
  - "Compared Meta Quest headsets in research published at IEEE VR 2025."
homepage_featured_image: "kuka.gif"
---

I interned at Ingenuity Labs at Queen's University in the summer of 2024 under the supervision of Dr. Matt Pan (MITHRIL), working with PhD candidate Eric Godden on human-robot interaction and virtual reality. We evaluated the hand-tracking accuracy of commercially available headsets using a seven-DOF KUKA LBR iiwa R7 and an open-source, anthropomorphic 3D-printed hand. We tested the Meta Quest Pro and Quest 3 by moving the arm through repeatable trajectories. Our work contributed to a paper published at IEEE VR 2025 in France, [available here](https://ieeexplore.ieee.org/document/10916819/figures#figures).

![F1](photos/F1.jpg)

Our ground-truth system used multiple motion-capture cameras to track reflective markers with sub-millimetre accuracy. We embedded markers in the 3D-printed hand and added another set to the VR headset. Knowing both poses allowed us to calculate the hand position relative to the headset in the motion-capture frame. We compared that transformation with the headset's internal estimate to measure hand-tracking error.
![F2](photos/F2.jpg)

We tested hand tracking at many positions throughout the workspace. The robot repeated the same trajectory for each headset, eliminating variation between trials and reducing uncertainty in the test conditions.

![F3](photos/F3.jpg)

The Quest Pro produced slightly better hand-tracking performance. In the heat map below, blue cells indicate lower Euclidean error and red cells indicate higher error across the test volume. The paper provides a more complete interpretation of these results.

![F4](photos/F4.jpg)

The results also indicate that Meta uses predictive algorithms to estimate where the hand is moving. The plot on the right shows initial lag at the start of a motion, followed by the estimate catching up as the headset gathers more trajectory data.

![F5](photos/F5.jpg)
