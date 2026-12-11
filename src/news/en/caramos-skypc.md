---
title: CaramOS x skyPC: a light computer here, a powerful one far away
seoTitle: skyPC on CaramOS: drive a powerful PC from a light one
description: skyPC, a remote desktop app made in Vietnam, has a Linux version that runs on CaramOS. An old computer with CaramOS opens skyPC and does heavy work on a powerful PC elsewhere.
date: 2026-12-11
image: /assets/news/caramos-skypc.webp
imageSize: 1080x702
imageAlt: The skyPC and CaramOS logos side by side, above a laptop linked to a powerful desktop computer
category: Partners
tags: skyPC, remote desktop, remote desktop on Linux, old computers, Vietnamese software
---

Making a decent technology product in Vietnam is hard enough. CaramOS took on an operating system: free Linux with Vietnamese and an input method built in, apps installed with a button, running smoothly on the 2 GB and 4 GB computers many families, small offices and school labs still use. skyPC took on remote desktop: its own technology to stream a screen fast enough for work, graphics and games over the network.

Put the two side by side and the gap between a light computer and heavy work almost disappears. That is why skyPC and CaramOS are working together.

## Where a light computer runs out of road

With CaramOS on an old computer, online classes, documents, Zalo and films all work. Then one day you need to edit a video, run a program that only exists for Windows, or play a heavy game. A 4 GB computer cannot carry it, and the usual answer is a new computer.

There is another way: keep a powerful computer in one place, at home or at work, and control it from the light one in your hands. The screen, mouse and keyboard are the light computer's; the computing power is the powerful one's.

## What skyPC is

skyPC is a remote desktop app made by Sub2S in Hanoi. According to [the skyPC site](https://theskypc.com/en), it is free for personal use and runs on Windows, macOS, Linux, Android and in a web browser. The Windows, macOS and Linux versions can both accept connections and control other computers.

The skyPC team states under 10 ms latency on direct connections, up to 4K at 240 frames per second, full 4:4:4 colour for sharp text, and AES-256 end-to-end encryption. These are skyPC's figures; we have not measured them ourselves.

## Install skyPC on CaramOS

We tried skyPC 0.13.1 on CaramOS 1.5.4, Xfce edition: it installed and ran without any changes.

1. On [the skyPC download page](https://theskypc.com/en/download), under **Linux**, choose the **.deb (x64)** download. The .deb is for Ubuntu 22.04 and later; CaramOS is built on Ubuntu 24.04, so this is the one.
2. Double-click the `skypc_..._amd64.deb` file in your Downloads folder and follow the install window; enter your password when asked. If you prefer the Terminal, the command below in the Downloads folder does the same.
3. Open **skyPC** from the menu and sign in with an email address, a Google account or a phone number.

```
sudo apt install ./skypc_*_amd64.deb
```

![skyPC 0.13.1 on CaramOS 1.5.4, Xfce edition: the skyPC sign-in window, with the skyPC icon on the taskbar and in the tray](/assets/news/skypc-tren-caramos-xfce.webp 1280x800)

## Good to know

- skyPC starts at login and has an icon in the tray. The package also installs a background service (`skypc-host`) so the computer can accept remote connections. To remove skyPC, use **Installed** in the App Center.
- skyPC is closed-source software by Sub2S. Questions about accounts, features or bugs in skyPC go to the skyPC team at [theskypc.com](https://theskypc.com/en). If installing on CaramOS goes wrong, tell us with the **Feedback & Help** button on the taskbar.
- skyPC is not in the App Center yet. When that changes, we will say so on the News page.

## Building Vietnamese software together

We believe Vietnamese software goes further when teams connect and complement each other. One side keeps old computers running smoothly and for free; the other keeps the link to a powerful computer fast.

If you make software for Vietnamese users and would like to work with CaramOS, write to us on the [Contact](/en/contact/) page.
