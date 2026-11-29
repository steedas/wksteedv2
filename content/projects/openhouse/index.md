---
title: "Honda Canada Mfg. Open House 2025"
date: 2025-08-07
description: "Assembling a model CR-V automatically"
summary: "Designing a cobot end effector for automated model-vehicle assembly"
tags: ["welcome", "new", "about", "first"]
showDate: true
homepage_featured: true
featured_rank: 7
featured_short_title: "Honda Cobot Assembly Demo"
overview_video: "_O8uhkxhAqw"
featured_summary: "Helped design a magnetic rack-and-pinion end effector for a UR cobot demo that automatically assembled a 3D-printed CR-V model."
featured_result: "100% success rate during demo day with team integration"
featured_tags: ["UR10e", "End Effectors", "Arduino", "3D Printing", "Automation"]
card_highlights:
  - "Helped create a UR10e cobot demo that assembled a 3D-printed Honda CR-V model."
  - "Designed a magnetic rack-and-pinion end effector with Arduino-controlled tooling."
  - "Achieved a 100% assembly success rate throughout the public demo day."
homepage_featured_image: "crv.gif"
---

Door Install
{{<youtube 0omiKLQ10_Q>}}


### Why?

At Honda, we had access to cobots for demonstrations and public open houses. One demo used a robot arm to take small 3D-printed CR-V parts from a visitor's hand and assemble them onto the model vehicle.

![feured](featured.png)

### What?

I helped design the end effector. Magnets hold parts that contain matching inserts, and a rack-and-pinion mechanism pushes each part off during placement. We 3D-printed the tooling because the process was inexpensive and supported fast iteration.

![EEDesn](photos/EEDesign.jpg)
Design diagram


![Printed](photos/IMG_3393.jpg)
Halfway through the build


### How?

The UR controller communicates with an Arduino Nano through its available GPIO. It sends an analog output voltage, which the Arduino maps to a servo position. The Arduino provides the PWM update rate that the UR controller could not generate onboard.

![Hobby](photos/hobby.png)
Servo-control concept

ArUco tags allowed the robot to estimate each part's pose before pickup. Their unique IDs distinguished the hood, tailgate, and front and rear doors. My teammates developed the robot controls, which achieved a 100% success rate during the public demonstration.

![Aruco](photos/marker42.png)
