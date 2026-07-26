---
title: "Quasi-Direct Drive and 3-Phase Inverter"
date: 2026-01-09
description: "Driving brushless motors using a custom PCB"
tags: ["welcome", "new", "about", "first"]
homepage_featured: true
featured_rank: 1
featured_short_title: "Custom 1 kW BLDC Actuator"
overview_video: "fw3Frv8JM9E"
featured_summary: "Designed and assembled a custom STM32 motor-control PCB for three-phase BLDC actuation, encoder feedback, current sensing, CAN communication, and regenerative overvoltage protection."
featured_result: "Four-layer inverter hardware and 3D-printed cycloidal gearbox through multiple PCB revisions"
featured_tags: ["KiCad", "STM32", "BLDC", "CAN", "Power Electronics", "Onshape"]
card_highlights:
  - "Designed a four-layer STM32 inverter for three-phase BLDC motor control."
  - "Integrated encoder feedback, current sensing, CAN, and regenerative overvoltage protection."
  - "Built a modular 19:1 cycloidal gearbox and iterated through multiple PCB revisions."
---

{{<youtube QQQ6x_gYWPg>}}
Speed Control Test with 19:1 Cycloidal Gearbox

{{<youtube cvpoDrAHh-k>}}
Space Vector PWM Implemented

{{<youtube 0OirFBX9P-M>}}
6-Stage Commutation with varying target velocity

![exploded](images/exploded.png)
Exploded view of the cycloidal gearbox


### Why?

I designed a custom ESC to better understand three-phase motors and their control. These motors are widely used in precision robotic actuators. I am currently testing the fourth PCB revision.

I also designed a modular cycloidal gearbox and housing so the actuator can be reused in future robotics projects.

![V3](images/V3-Real.png)
Version 3 — buck-converter problems

![V2](images/V2.png)
Version 2 - had layout problems

![V1](images/V1-Real.png)
Version 1 - missing critical components

### What?

I designed a two-sided, four-layer board in KiCad and had it fabricated and assembled by JLCPCB. It supports encoder communication over I2C and SPI, CAN and UART communication with an external MCU, regenerative overvoltage protection through a brake-resistor circuit, and current and voltage monitoring. Testing has confirmed operation up to 1 kW, although I am still characterizing its full power limits.


### How?


### Electrical Design

I designed the board in KiCad using component datasheets and reference designs from other engineers.

![top](images/topcircuit.png)
Three-stage buck converter and connectors

![bottom](images/bottomcircuit.png)
MCU, Gate Drive, Overvoltage and CAN IC circuits

### Mechanical Design

I designed the mechanical assembly in Onshape. It uses two cycloidal disks positioned 180 degrees out of phase to reduce vibration, with bearings at each rotating interface to reduce friction.

![exploded](images/exploded.png)
Exploded view

![general](images/generalized.png)

The key dimensions are parameterized so the design can accommodate different motors, gear ratios, and output bolt patterns.

![section](images/Section.png)
Section view

Tuning the tolerances required the most iteration because they directly affect efficiency and backlash.

![backmotor](images/IMG_3846.jpg)
Back motor mount install

![pins](images/IMG_3847.jpg)
Pin install

![pcb](images/IMG_3848.jpg)
PCB install

![eccentric](images/IMG_3849.jpg)
First eccentric shaft

![firstcycloid](images/IMG_3849.jpg)
First cycloid install

![firstcycloid](images/IMG_3861.jpg)
Output shaft install



### Problems and Revisions

The first revision had two major assembly errors. I omitted a required gate-driver capacitor after mistaking it for a non-critical decoupling component. The driver would not operate without it, so I soldered an external capacitor directly to the pin as a temporary fix (red). I also installed a resistor where capacitor 5C3 belonged (blue), which required reworking a 0402 component.

![mistake](images/mistake.jpg)

That revision reinforced the value of a complete schematic and bill-of-materials review before manufacturing.
