---
title: "3D-Printed Quasi-Direct Drive Actuator and Custom 3-Phase Inverter"
date: 2026-01-09
description: "Driving brushless motors using a custom PCB"
tags: ["welcome", "new", "about", "first"]
homepage_featured: true
featured_rank: 1
featured_short_title: "Custom 3D-Printed BLDC Actuator"
overview_video: "fw3Frv8JM9E"
featured_summary: "Designed and assembled a custom STM32 motor-control PCB for three-phase BLDC actuation, encoder feedback, current sensing, CAN communication, and regenerative overvoltage protection."
featured_result: "Four-layer inverter hardware and 3D-printed cycloidal gearbox through multiple PCB revisions"
featured_tags: ["KiCad", "STM32", "BLDC", "CAN", "Power Electronics", "Onshape"]
card_highlights:
  - "Designed a four-layer STM32 inverter for three-phase BLDC motor control."
  - "Integrated encoder feedback, current sensing, CAN, and regenerative overvoltage protection."
  - "Built a modular 19:1 3D-printed cycloidal gearbox with measured torque up to 20Nm"
---

I designed a custom ESC/inverter to better understand three-phase motors and their control. I also designed a modular cycloidal gearbox and housing so the actuator can be reused in future projects (stay tuned). I am on iteration #5 of the PCB and iteration #3 on the gearbox/actuator as of now. 

![done](images/LabelledBack.png)
ESC V0.5 - 4 layer board

![package](images/IMG_4083.jpg)
Actuator v3 - 19:1 cycloid, PLA+ housing 


### What/How?


### Electrical Design

I designed the board in KiCad. It is a 4-layer board. It uses an STM32G4341 microcontroller to command a DRV8353S gate driver to control the three half-bridges. I used ISC027N10NM6 NMOS Transistors because of their low 2.7mOhm Rds (on), low gate charge capacitance (58nC Qg and 62nC Qrr), and 192A max Id. An onboard AS5048A encoder collects 14-bit rotor angle readings from the motor at  11.25 kHz, which is suitable for FOC which works smoother with larger encoder refresh rates. For external communication, I included an SN65HVD230DR CAN transceiver. The board also supports external UART communication as well.

![front](images/LabelledFront.png)
![back](images/LabelledBack.png)

![first](images/FirstRow.png)
AS5048A Encoder Circuit, SN65HVD CAN circuit (with optional terminating resistors), Power I/O, LED indicators 

![second](images/SecondRow.png)
MCU Connection and Gate Driver Circuit

![third](images/ThirdRow.png)
60V max input to 3.3V output using LMR3802

![layers](images/CADDesign.png)
Four layer architecture

I am on my fifth version to date. I wanted to share what I have learned from the failed iterations so far:

### Version 3/4 - Buck Convertor Problems
![V3](images/V3-Real.png)

In my third version I used the LMR36506R53 buck to step down 60V (max) to 3.3V to power all of the ICs. This buck overheated because I made a design misjudgement: MODE/SYNC tied to VCC → forced FPWM → continuous 2.2 MHz switching → circulating current + switching losses → tiny 2×2 mm regulator gets much hotter than expected. 
![V3](images/FailedBuck.png)
MODE_SYNC tied to VCC asserts FPWM mode [(see page 27 here)](https://www.ti.com/lit/ds/symlink/lmr36506-q1.pdf?ts=1788623123252&ref_url=https%253A%252F%252Fwww.ti.com%252Fproduct%252FLMR36506-Q1)

This meant it didnt operate as efficiently and lead to overheating:

![overheat](images/overheat.png)
85 degrees Celsius with 24Vin!

This version was usable for low modulation demos but I would get undervoltage lockout faults when using a more extreme duty cycle on the h-bridges. I replaced the LM36506R53 with a more heavy-duty 2A LMR38020 buck in V4 and this solved my 3.3V power issues.

### Version 2 - Layout Problems
![V2](images/V2.png)

My second version fixed the missing components from version 1 but did not optimize the layout of the high frequency capacitors, which led to incredibly unsmooth commutation. Having high frequency (0.1uF, 1uF) capcitors near the high side MOSFET is critical to minimize the loop area (V+ -> through H-bridge -> V-). Reducing the loop area reduces unwanted electromagnetic interference which can cause the unstable motion as you can see below.

{{<youtube ICrJ6x7ssOU>}}

The layout reccomendations from TI for the DRV8353S circuit has ceramic capacitors placed incredibly close to the high side mosfet (light red planes). 


![TI](images/TILayoutSuggestion.png)

Comparing to my circuit above, the MOSFETS are staggered and the bypass capacitors are therefore very far from the low side MOSFET -- this leads to a large induced loop and a lot of EMI. I was careful to copy this layout as best as possible in V3 onwards and it paid off.

### Version 1 - Missing Components
![V1](images/V1-Real.png)

My first version missed key components for the DRV8353S circuit. I was excited to get the board manufactured and didn't give it a look over -- I forgot the 1uF decoupling DVDD capacitor (red arrow) and misplaced the VGLS 1uF decoupling capacitor with a resistor (blue arrow).

![mistake](images/mistake.jpg)
Missing cap on the red arrow pin, and resistor in place of where a cap should be (blue arrow).

**DVDD** is the 5-V internal regulator output. Without the capacitor, the IC cannot regulate its voltage internally and the board wont function. **VGLS** is the 11V internal regulator output. Without the capacitor, the IC cannot generate the 11V that is used for turning on and off the transistors.

![VGLS](images/VGLS.jpg)

I was able to tack some capacitors into place to get a demo going but I definitely learned a lot about checking my work with these mistakes.

{{<youtube 4Z468AINDNo>}}

Overall -- I made a lot of mistakes with this project. Each one has made me learn "the hard way" by burning money on components and has made me improve my design skills. 

![graveyard](images/graveyard.jpg)
Graveyard

### Mechanical Design

I designed the mechanical assembly in Onshape. It uses two cycloidal disks positioned 180 degrees out of phase to reduce vibration, with bearings at each rotating interface to reduce friction. All of the housing is 3D printed using PLA+, mainly for cost reasons.

![exploded](images/Explosion.png)
Exploded view

![section](images/section.png)
Section view


![inhand](images/IMG_4083.jpg)
In hand


The key dimensions are parameterized so the design can accommodate different motors, gear ratios, and output bolt patterns.
![general](images/generalized.png)


Tuning the tolerances required the most iteration because they directly affect efficiency and backlash.

![first](images/IMG_4074.jpg)

![second](images/IMG_4075.jpg)
Inserting MJ5208 into the mid section housing

![third](images/IMG_4076.jpg)
Pins and first eccentric hub installed

![fourth](images/IMG_4077.jpg)
Bottom retaining hub installed

![fifth](images/IMG_4079.jpg)
First cycloid installed

![sixth](images/IMG_4080.jpg)
Second cycloid and eccentric shaft installed

![seventh](images/IMG_4081.jpg)
Output hub installed

Some older iterations:

### Version 2

![v2Cad](images/V2CAD.png)

Version two featured thermal venting and strain relief for the external wiring and a slightly thicker profile

### Version 1

![v1Cad](images/V1CAD.png)

Version one featured a pocketed mid section, a ~2cm cycloidal gearbox and large retaining bearings on both the top and bottom side of the gearboxes to manage axial loads.

### Controls

### 6-Step Commutation

![6-step-diagram](images/SixStep.png)


{{<youtube 0OirFBX9P-M>}}
6-Stage Commutation with varying target velocity

### Space Vector PWM

{{<youtube cvpoDrAHh-k>}}
Space Vector PWM Implemented


### FOC

{{<youtube QQQ6x_gYWPg>}}
Speed Control Test with 19:1 Cycloidal Gearbox


### 




