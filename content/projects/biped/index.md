---
title: "Working Towards a Bipedal Robot"
date: 2026-12-09
description: "Home surveillance and companionship robot"
tags: ["welcome", "new", "about", "first"]
featured_short_title: "Working Towards a Bipedal Robot"
featured_summary: "Ground-up design and build of a bipedal robot"
featured_result: "1.4m wingspan, 7kg, payload-deployable, telemetry capable"
featured_tags: ["KiCad", "STM32", "BLDC", "CAN", "Power Electronics", "Onshape"]
card_highlights:
  - "8 DOF with my custom actuators, ~8kg, LiDAR, TOF sensors"
  - "Attempting integration of custom power management board and autonomous charging"
---

*This project is ongoing*

I'm working on a bipedal robot that is designed to live at home. I don't have the right environment for a real pet so this is the next best thing. I also needed to find a use case for the [actuators I built](https://wksteed.net/projects/actuator/) and landed on this.


I'm at the point now where I'm firming up on the high level requirements, some of the main ones:

Must:

- Be able to navigate rooms autonomously and stairs
- Be able to keep up with walking humans
- Can self-recover from falls
- Greater than 30 min battery life
- Apply RL environments like Isaac Sim

Nice to haves:

- Can self-dock and charge
- Some sort of LLM talking/reasoning


![stairs](images/stairs.png)
The kinematics must allow for stair climbing!



### What/How?


### Electrical Design

### Board 1: MCU Pi Hat

I chose a Raspberry Pi 5 as the MCU for cost and similar open-source projects and built a Pi hat to support the power stage (5.1V at 6A), the 2x CAN-FD to SPI conversion (Pi's don't natively have CAN transceivers) for the actuators, an IMU for orientation estimation and pin headers/connector for an ELRS receiver, TOF sensors, auxiliary GPIOs for when I forget something, and a connector for the RPLidar C1. The board is four layers with a dedicated ground and mixed power/signal plane.

Fabrication!
![fab](featured.jpg)

Front
![front](images/front.png)

Back
![back](images/back.png)


CAN2 to SPI and IMU
![s1](images/schematic1.png)


CAN1 to SPI and step down from 48Vmax to 5.1V (6A) and 3.1V (0.5A)
![s2](images/schematic2.png)


Connections to 40pins of MCU
![s3](images/schematic3.png)


Connectors for external sensors(mostly JST-2.54)
![s4](images/schematic4.png)

### Bring Up

I don't have the Pi yet so all i can validate is the power circuit. So far both the 5.1V and 3.3V rails are working, the ICs are within spec temp and the current draw is within expectation:

5.1V rail
![5v](images/5v.jpg)

3.3V rail
![3v3](images/3v3.jpg)

IR temps
![temp](images/temp.jpg)

Current draw (27mA at 24V for 1x buck, 2x CAN transceiver, 2x CAN to SPI, 1x IMU, 3 LEDs)
![current](images/load.jpg)



### Board 2: Power Management Board

This board is still in progress, but it should be able to handle the inrush current for charging the capacitors and also assert an emergency shutdown if overcurrent is sensed. I like [Josh Pieper's design](https://mjbots.com/products/mjbots-power-dist-r4-5b) and am planning to use the NMOS saturation region approach like he did:

![pd](images/powerdist.png)






