---
title: "Honda Canada Mfg. Open House 2025"
date: 2025-08-07
description: "Assembling a model CR-V automatically"
summary: "Using robotics to help in the kitchen"
tags: ["welcome", "new", "about", "first"]
showDate: true
homepage_featured: true
featured_rank: 7
featured_short_title: "Honda Open House Robot Demo"
featured_summary: "Helped design a magnetic rack-and-pinion end effector for a UR cobot demo that automatically assembled a 3D-printed CR-V model."
featured_result: "100% success rate during demo day with team integration"
featured_tags: ["UR10e", "End Effectors", "Arduino", "3D Printing", "Automation"]
---

Tailgate Install
{{<youtube _O8uhkxhAqw>}}

Door Install
{{<youtube 0omiKLQ10_Q>}}


### Why?

At Honda we are lucky to have access to cobots that are used for demos/open houses. This year one of our demos was a 3D-printed CR-V assembly, which grabs small car parts out of your hand using a robot arm and places them on the car.

![feured](featured.png)

### What?

I helped design an end effector. It uses magnets to attract the parts (the parts have magnets inside of them) and a rack and pinion to push them off. Everything is 3D-printed because its cheap and easy to prototype with.

![EEDesn](photos/EEDesign.jpg)
Design diagram


![Printed](photos/IMG_3393.jpg)
Halfway through the build


### How?

The servo controls work by using the GPIOs available on the UR10e controller to talk to the Arduino Nano. The UR5e sends an analog output voltage to the Arduino, and depending on that voltage, the Arduino commands the servo to a specific position. We had to use an intermediate arduino because the UR10e does not have onboard PWM capabilities at the speed we needed to command the servo.

![Hobby](photos/hobby.png)
Courtesy of my number one source ChatGPT

Picking/placing the part on the was done using ARUCO tags to detect where the car part is relative to the robot, and then move towards it to try and pick it up. Using the unique ID on the ARUCO tag, we could differentiate between a hood, tailgate, front/rear doors, etc... My teammates worked on the robot controls and had an 100% success rate during demo day.

![Aruco](photos/marker42.png)




