## Does your computer need CaramOS 2?

There is no hurry. CaramOS 1.7 keeps getting security updates: Linux Mint 22.3 and Ubuntu 24.04, which it is built on, are supported until April 2029. If your computer works well, keep using it.

The upgrade never starts by itself. When it is your computer's turn and nothing stands in the way, the Update Center shows an invitation. The computer upgrades only if you click it; otherwise it stays on CaramOS 1.7.

| What the Update Center shows | What to do |
|---|---|
| No invitation | Nothing. Invitations go out to a few computers at a time; yours will get one later. |
| An invitation, **Upgrade to CaramOS 2** | Read [section 1](#section-1) first, then click when the computer can be left to it for a while. |
| The computer cannot be upgraded yet, with a reason | Look the reason up in [section 2](#section-2). |
| The computer is on CaramOS 2 and you want to go back | See [section 3](#section-3). |
| The computer was moved to Linux Mint 27 with Linux Mint's own tool | See [section 4](#section-4). |

## 1. Before you upgrade

The computer goes through these steps, and changes nothing for real until the last one:

1. **A look at the computer.** It checks what could stand in the way, how much it has to download and how much free space it needs. Nothing changes yet.
2. **Your answer.** The window lists the apps that will be replaced, those that have to go, and the software sources that will be switched off for now. It goes on only when you agree.
3. **The download.** If the network is slow or drops, the next try picks up where it stopped. On a metered connection it asks you before downloading.
4. **A trial run on a copy.** The whole upgrade is tried on a throw-away copy of the system, and settings, accounts and apps are compared afterwards. If anything is wrong, it stops here and tells you; the real system has not been touched.
5. **A way back.** With Timeshift set up, it takes a Timeshift snapshot; otherwise it keeps a copy of the system itself. Without room for that copy, it does not upgrade.
6. **The restart and the upgrade.** The upgrade runs as soon as the computer starts, before the login screen. You cannot use the computer meanwhile.

Before you click:

- **Copy your important files to another drive.** The upgrade does not touch the documents, pictures and other files in your home folder, but a copy of your own never hurts.
- **Plug in the charger** on a laptop.
- **Allow time.** On a fast computer the upgrade itself takes about half an hour. A slow one, especially with an old hard disk, can take a few hours. The trial run takes about as long, but you can keep working while it runs.
- **Check the free space.** The window says how much the computer needs. If it is short, see [section 2](#section-2).

Do not switch the computer off while it upgrades. After a power cut it carries on at the next start. If three starts were not enough, it asks you whether to carry on or go back to CaramOS 1.7.

When you log in to CaramOS 2 for the first time, it tells you that it is done and what is new. Your accounts, passwords, settings and the apps you installed are still there. In a school lab, the whole lab is upgraded together, and student computers get no invitation of their own.

## 2. What stops an upgrade

The computer always gives the reason in one sentence. Some you can fix yourself; others mean that the computer stays on CaramOS 1.7.

| The computer says | What it means, what to do |
|---|---|
| This computer does not have all of CaramOS 1.7 yet | Open the Update Center, install every update, restart and try again. If that does not help, see [When a computer does not get the new CaramOS](/en/guide/updates/). |
| Not enough free space | Delete files you do not need or move them to another drive, empty the trash, and try again. Setting up Timeshift on another drive also saves space. |
| Not enough space in /boot | This partition holds the Linux kernel, the core of the system. Old kernels are usually removed already; if it is still too small, click **Ask for help** and we will guide you. |
| The NVIDIA card needs the driver 470 or older | These are older cards such as the GT 710 or GT 730. CaramOS 2 has no driver for them, so the computer stays on CaramOS 1.7, which gets security updates until April 2029. |
| A driver was added separately and CaramOS 2 has no new version of it | For example a Wi-Fi or graphics driver installed by hand. The computer names it. Remove it if you no longer need it, or wait for a new version. |
| Packages are held at their old version | The computer names them and gives the command that releases them. Release them and try again. |
| An outside software source has nothing for CaramOS 2 yet | The source is switched off during the upgrade; switch it back on when it has a new version. If apps from that source cannot be kept on CaramOS 2, the computer names them, and you choose between removing them and waiting. |
| The computer belongs to a lab with Veyon | The teacher's and the students' computers have to move together. Whoever runs the lab does this for the whole lab. |
| The computer starts with the old control groups (cgroup v1) | CaramOS 2 cannot run that way. Click **Ask for help** and we will show you how to remove that setting. |
| An encrypted home folder whose owner has not logged in | This does not stop the upgrade, but the computer cannot look at that folder first. Ideally its owner logs in once before the upgrade. |
| The computer uses neither Cinnamon nor Xfce | CaramOS 2 comes in these two editions only. |

Computers that use VirtualBox, or a screen connected over USB (DisplayLink), cannot be upgraded for now: neither works with the Linux kernel of CaramOS 2 yet.

## 3. Going back to CaramOS 1.7

The way back is kept for 30 days after the upgrade. Going back puts the system back exactly as it was before. The files in your home folder stay as they are, including those you made after the upgrade.

- **The computer works:** open the Update Center, click **Back to CaramOS 1.7**, confirm, and let the computer restart.
- **The upgrade did not finish after three starts:** on the start-up screen, press **2** to go back to CaramOS 1.7.
- **Timeshift was set up before the upgrade:** you can also go back with Timeshift, using the snapshot taken right before the upgrade.

After 30 days, the Update Center asks whether to delete that copy and get the space back.

## 4. Moved to Linux Mint 27 with Linux Mint's own tool

Linux Mint's own upgrade tool does not know about the parts of CaramOS. A computer moved with it usually loses Vietnamese typing and much of CaramOS. Since 1.7.0.2, CaramOS blocks that tool, but a computer that ran it before is still affected.

On such a computer the Update Center says that it needs a repair before CaramOS 2. Please do not run any more upgrade commands, and click **Ask for help** so that we can help you.

## 5. Installing CaramOS 2 instead of upgrading

You can also install CaramOS 2 from a USB stick, as for a first installation. That erases the system drive, so copy every file you want to keep to another drive first. Apps you added, printers, saved Wi-Fi networks and other settings have to be set up again.

On a computer with an older NVIDIA card (driver 470 or older), install CaramOS 1.7 instead. The download page has both.
