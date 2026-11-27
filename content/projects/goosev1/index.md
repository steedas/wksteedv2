---
title: "Designing a 3D Printed Robot Arm to Clean My Room"
date: 2023-12-29
homepage_featured: true
featured_rank: 4
featured_short_title: "4-DOF 3D-Printed Robot Arm"
overview_video: "Ubg6Q48UfvI"
featured_summary: "Designed, built, wired, and programmed a four degree-of-freedom robot arm with a half-meter workspace, stepper actuation, homing, and basic kinematics."
featured_result: "2 kg payload prototype with custom mechanical and electrical integration"
featured_tags: ["SolidWorks", "Kinematics", "Stepper Motors", "CAD", "Fabrication"]
card_highlights:
  - "Built a four-degree-of-freedom, 3D-printed robot arm with a half-meter workspace."
  - "Integrated the mechanics, stepper electronics, limit switches, and custom wiring."
  - "Implemented homing and basic kinematics for a 2 kg payload prototype."

homepage_featured_image: "arm.gif"
---

![CADIso](photos/CADIso.png)
_Final CAD for Goose V1_

I always have a messy desk. To fix it, I designed, assembled, and programmed an open-source, **four-degree-of-freedom**, **half-meter-workspace**, **2 kg-payload, 3D-printed** robot arm that can pick up objects and wipe countertops.

## Experience, Learning & Skills


### Experience & Skills

- I followed [Shigley's Engineering Design Process](https://ia903102.us.archive.org/33/items/MechanicalEngineeringDesign9th/Mechanical%20Engineering%20Design%209th.pdf) through many iterations of **mechanical, electrical and software design**.

- I developed skills in **full-system mechanical design** in **SolidWorks**, modular and parametric part design, electronic **circuit design and debugging**, microcontroller hardware integration, and **elementary robotic control (FKin and IKin)**.

### Learning

- **Be dumb enough to start but smart enough to learn** - I didn't think too hard about starting a larger project like this one or else I would have scared myself off from actually doing it. I found that it is best to embrace the unknown and adapt quickly to design problems as they present themselves.

- **Design parts to fail (in CAD and physically)** - I iterated on the wrist design approximately 20 times. Initially, I created a new SolidWorks part and redesigned the geometry from scratch for every revision, which was extremely inefficient. A better approach is to _fix the high-level geometry early and parameterize sketches around it_. This keeps iteration within one part and limits changes to controlled dimensions. I also learned to _modularize parts for quick replacement_. When a large, hard-to-reach component fails, remanufacturing and reassembling it can create a major setback. Discrete, exchangeable, and spatially thoughtful parts save time during iteration.

### Motivation

I think robot arms are beautiful paradoxes; complicated in most engineering aspects, but perform tasks like picking up objects that are ostensibly so simple. This project was motivated to explore and learn from these engineering complexities and attempt to execute some simple tasks like picking up objects and following trajectories.

{{<youtube HXJOnWBbcwM>}}

_This video demonstrates the mechanical complexity of spherical wrists. Designers must transmit rotation from actuators near the elbow to mutually perpendicular wrist joints._

### Technical Details

### Mechanical

The mechanical design took approximately six months and 15 iterations to refine. Belt drives allowed me to reposition heavy motors to better balance the linkage loads.

![BeltSlide](photos/BeltSlide.png)

Because I selected lower-cost open-loop stepper motors, I needed another way to establish each linkage position relative to its end stop. I used limit switches for homing.

![LimitSwitches](photos/LimitSwitches.png)

I selected a linear-rail, rack-and-pinion gripper inspired by [Chris Annin's design](https://www.anninrobotics.com/post/new-servo-gripper-for-the-ar4). The servo provides basic tactile feedback by detecting the onset of a stall, although a dedicated force sensor on the finger would be more responsive.

{{<youtube fDsLJ5_tpG0>}}

For scale, here is Goose V1 beside several industrial KUKA robots and a person.

![SizeComp](photos/SizeComparison.png)


### Electrical

The mechanical sensor and actuator choices determined the electronics architecture. Two 36 V, 480 W power supplies connected in parallel power four stepper motors—three NEMA 23 motors and one NEMA 17—and their drivers. The combined rating is comparable to some microwaves or small ovens.

![ElecOverview](photos/Electrical.jpg)

Stepper-motor drivers translate pulse signals from the Teensy 4.1 into the controlled phase currents required by the motors. They also protect the control electronics and strongly influence motion quality and reliability.

![SineWave](photos/sinewave.png)
_The microcontroller supplies square-wave step pulses (top), while the driver regulates the motor phases as stepped sinusoids. Increasing the microstep resolution produces smoother motion at the cost of incremental torque._

After several [A4988 drivers](https://www.pololu.com/product/1182) failed, I replaced them with more robust StepperOnline [DM556T](https://www.omc-stepperonline.com/en-ca/digital-stepper-driver-1-8-5-6a-20-50vdc-for-nema-23-24-34-stepper-motor-dm556t) and [DM542T](https://www.omc-stepperonline.com/en-ca/digital-stepper-driver-1-0-4-2a-20-50vdc-for-nema-17-23-24-stepper-motor-dm542t) drivers that met the voltage and current requirements. I enclosed the electronics for compactness and protection, although the cable management still has room for improvement.

![Enclosure](photos/ElectronicsBOX.jpg)

The final electronics upgrade was replacing an older Arduino ATmega board with a Teensy 4.1. Its 600 MHz clock and 1,024 KB of SRAM provided much more computing headroom for smoother kinematics.

![Teensy](photos/TeensyVSArduinoMega.jpg)

_The Teensy 4.1 performs 330.57 times better than a standard Arduino Mega when tested on a CoreMark CPU Benchmark_

### Software

I started by developing a homing algorithm that moves each linkage toward its limit switch until contact establishes a known reference position.

{{<youtube i__zOyVYYi0>}}


I simplified the mathematical model to reduce computation. First, I controlled only the end-effector position, not its orientation. Second, I approximated the three-link robot as an open-chain, two-link mechanism, leaving two variables to solve instead of three.

![KinModel](photos/KinematicModel.png)

Using this model, FKin became trivial because it was simply a matter of plugging in Theta1 and Theta2 into the two nonlinear equations in the diagram.

For inverse kinematics, I expressed Theta1 in terms of Theta2 and searched the possible values for the solution with the lowest error.

The model is computationally inefficient and geometrically approximate, but it was sufficient for this prototype. The remaining linkage-angle errors likely came from imperfect belt geometry, belt slip, and stepper-position loss under load. A future revision would use a more rigorous manipulator model and closed-loop joint feedback.

![Error](photos/Error.jpg)

I learned a lot from this project! I have been reading [Robot Modelling and Control by Spong](https://books.google.ca/books/about/Robot_Modeling_and_Control.html?id=cPhvxwEACAAJ&redir_esc=y) and hope to apply the ideas in a future project.


{{<youtube ScoGvFjFqGs>}}

---
