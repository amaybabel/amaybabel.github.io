---
title: "\"Touch\" makes or breaks full-dive VR"
description: "Why I stopped working on vision and started working on touch."
date: 2026-12-30
draft: false
---

I recently decided to spend the foreseeable future working on how to simulate "touch" in full-dive VR. (The technical term covers a bit more than touch, but I'm sticking to my promise of no jargon in these posts.) If you haven't heard of it, full-dive VR (FDVR) is the idea of stepping into a virtual world that you can't tell apart from reality.

Originally, I was all about vision. I wanted to figure out how to stimulate the brain, electrically or otherwise, so that it stops processing input from the eyes and "sees" a virtual world instead, a bit like a controlled hallucination.

My logic was that the body's sensors (eyes, ears, nose, etc.) are basically APIs. Eyes are physical systems, not magical devices, so there has to be some way they encode data and send it to the brain, which decodes it into what you see. Find the right place to inject your own data, and you could hotswap the eyes for a stream of electrical pulses. I nicknamed this the "web server architecture", an idea that was kind of just spitballed before I really began working on any of this stuff.

Then I actually read about the biology + neuroscience behind this stuff, and working on vision got a lot harder to justify. Overriding a healthy person's eyes without permanently damaging or altering something is really difficult. You'd need invasive surgery too, but that's also true for touch, so I didn't knock vision for that.

On top of that, normal VR already exists. A headset is a relatively cheap way to recreate visual reality, no surgery required. We're still years away from one that looks completely natural, but [computer graphics are already getting pretty close to real life](https://www.youtube.com/watch?v=X9UKt_qtzvc). Between better hardware, better algorithms, and neural rendering, I'm pretty confident we can almost just Moore's law our way to photorealistic VR in the next half-decade. And if AGI shows up in that window, all of this happens even faster.

Touch, on the other hand, has no equivalent of the headset. The closest thing is a haptic suit, and there's a limit to what a suit can make you feel. You also still have to physically move, and your average Joe isn't gonna have a great time playing Call of Duty in VR if it requires Call of Duty levels of cardio. With a brain-computer interface (BCI), you could be lying in bed while your avatar does all the running. No suit, no omnidirectional treadmill. (Haptic suits also aren't the easiest thing to work on in a dorm.)

The obvious tradeoff is safety. Brain surgery is a big ask, and nobody should get it just to play video games right now. But the first people this helps won't be gamers. They'll be people who are paralyzed or have lost feeling in part of their body, and for them, getting touch back could easily be worth it. Understanding touch is also quite important for humanoid robots, so there definitely could be some ripple effects from field to field.

So that's why I'm working on touch. Artificial vision already has the funding and the brains behind it to succeed. I don't think touch has nearly as much, and I think that cracking that problem is going to have a domino effect on a lot of other human-enhancement technology. 

Lots of stuff to come from me in the future about this so be on the lookout.
