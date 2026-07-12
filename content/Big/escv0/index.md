---
title: "Quasi-Direct Drive and 3-Phase Inverter"
date: 2026-01-09
description: "Driving brushless motors using a custom PCB"
tags: ["welcome", "new", "about", "first"]
homepage_featured: true
featured_rank: 1
featured_short_title: "Custom BLDC Motor Controller"
featured_summary: "Designed and assembled a custom STM32 motor-control PCB for three-phase BLDC actuation, encoder feedback, current sensing, CAN communication, and regenerative overvoltage protection."
featured_result: "Four-layer inverter hardware through multiple PCB revisions"
featured_tags: ["KiCad", "STM32", "BLDC", "CAN", "Power Electronics"]
---

{{<youtube cvpoDrAHh-k>}}
Space Vector PWM Implemented

{{<youtube 0OirFBX9P-M>}}
6-Stage Commutation with varying target velocity

![exploded](images/exploded.png)
Exploded view of the cycloidal gearbox


### Why?

I made a custom ESC to better understand 3-phase motors and how they are driven. 3-phase motors are everywhere and are the go-to for precision robotic actuators. I'm currently testing with iteration #4 of the PCB.

I also made a modular cycloidal gearbox and housing for the actuator -- I intend to use these actuators for robotics projects in the future.

![V3](images/V3-Real.png)
Version 3 - had problems with buck convertor

![V2](images/V2.png)
Version 2 - had layout problems

![V1](images/V1-Real.png)
Version 1 - missing critical components

### What?



I made a 2-sided, 4 layer board using KiCAD and had it made/assembled using JLCPCB. It has encoder communication support via I2C and SPI, CAN/UART support for talking to a MCU, a brake resistor circuit for overvoltage protection, and current/voltage monitoring. I am still measuring exactly how much it can power it can handle, but I know for sure it can do up to 1kW.


### How?

I designed the board in KiCAD. I spend a lot of time looking at datasheets and other peoples work.

![top](images/topcircuit.png)
3 Stage Buck Convertor and Connectors

![bottom](images/bottomcircuit.png)
MCU, Gate Drive, Overvoltage and CAN IC circuits

### Problems

So far I made two really big mistakes -- I didnt' add a capacitor to one of the gate drive outputs because I thought was unnecessary. I thought it was a basic decoupling cap, but turns out, without it, the chip doesn't run at all... for now I've soldered to the pin (red) and have an external capacitor connected. I also got a component (5C3) mixed up and used a resistor instead of a capacitor (blue). Without the capacitor, chip doesn't run... Desoldering the 0402 component sure was fun.

![mistake](images/mistake.jpg)

Now at least I know to take the extra day to triple check everything...





