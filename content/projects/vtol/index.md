---
title: "Quadrotor VTOL Drone"
date: 2026-11-09
description: "For drowning rescues"
tags: ["welcome", "new", "about", "first"]
featured_short_title: "VTOL Drone for Drowning Rescues"
overview_video: "MGKKQ7s9hGI"
featured_summary: "Ground-up design and build of "
featured_result: "1.4m wingspan, 7kg, payload-deployable, telemetry capable"
featured_tags: ["KiCad", "STM32", "BLDC", "CAN", "Power Electronics", "Onshape"]
card_highlights:
  - "Drowning rescues in open-water environments are time-critical and expose lifeguards to hazardous conditions"
  - "We aim to reduce mean time to flotation and reduce urgency for lifeguards to enter the water for drowning rescues"
---

*This project is ongoing*

Apart of my final year project at Queen's me and my teammates Ethan, Michael and Patrick and building a drone to deploy an inflatable life preserver for drowning victims.


![done](featured.png)
Unfinished CAD -- targeting early 2027 completion



### What/How?


### Electrical Design

I am responsible for the electronics and controls archtecture design. This is what I landed on:

![architecture](images/architecture.png)
5 ESCs for propulsion, 15kgcm servos for control surfaces, a Pixhawk 6C mini for contols (Ardupilot) and a Raspberry Pi 5 for running 5Ghz telemetry back to the ground.

I designed an enclosure for everthing so all the electrical components could be treated as a point mass for the CoG calculations.

![modcad](images/modulev2.png)


![modreal](images/modulev2real.png)



### Electrical Validation

So far we have done some work to validate our propulsion systems against the manufacturer provided torque speed curves, and test our data links while we don't have the full plane yet to test:

We validated the torque speed curves here:

![propulsion](images/propulsion.png)

And have done some work to validate the 2.4GHz (controls) and 5GHz (telemetry) links

![telemetry](images/telemetry.png)


Stay tuned





