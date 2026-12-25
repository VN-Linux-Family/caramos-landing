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
- **Allow time.** While it downloads and tries the upgrade, you can keep working. The real upgrade after the restart takes from half an hour to over an hour, and you cannot use the computer meanwhile. After the trial run, the window gives the minutes measured on your own computer.
- **Check the free space.** The window says how much the computer has to download and how much more room the system will take. To give you an idea: a CaramOS 1.7 Cinnamon computer downloads about 2.6 GB, and the system grows by about 3.1 GB. Besides that, the drive needs room for the copy of the system that is the way back (about as much as the system takes now), unless Timeshift keeps it on another drive, and about 1 GB to spare. If it is short, see [section 2](#section-2).

Do not switch the computer off while it upgrades. After a power cut it carries on at the next start. If three starts were not enough, the start-up screen asks you: press **1** to carry on, **2** to go back to CaramOS 1.7. If nobody presses a key within two minutes, the computer goes on to the login screen.

When you log in to CaramOS 2 for the first time, it tells you that it is done and what is new. Your accounts, passwords, settings and the apps you installed are still there.

**School labs.** Computers on CaramOS 2 and on CaramOS 1.7 work together in one Veyon 4.11 lab, so a lab moves one computer at a time, and it does not matter whether the teacher's computer goes first or last. First, every computer of the lab needs “Veyon 4.11 (bản mới)” from App Center. A lab that still runs Veyon 4.7 or Epoptes moves to Veyon 4.11 first, on CaramOS 1.7 (see [section 2](#section-2)).

A lab computer is invited only once it has been put on the list, never in the general turns. A student computer is never invited by itself: whoever has its administrator password upgrades the students' computers one by one, best outside lessons, with three commands in a Terminal:

```bash
sudo caramos-ota --upgrade-offer on
sudo caramos-ota --get-upgrade
caramos-upgrade --window
```

The first puts the computer on the list, the second installs the upgrade program (skip it if it is there already), the last opens the upgrade window, which asks for the administrator password. To do it all in the Terminal, use `sudo caramos-upgrade --upgrade` instead of the last one. Students cannot do it themselves: every command needs the administrator password. A student computer that nobody upgrades stays on CaramOS 1.7, and the lab keeps working as before.

## 2. What stops an upgrade

The computer always gives the reason in one sentence. Some you can fix yourself; others mean that the computer stays on CaramOS 1.7.

| The computer says | What it means, what to do |
|---|---|
| This computer does not have all of CaramOS 1.7 yet | Open the Update Center, install every update, restart and try again. If that does not help, see [When a computer does not get the new CaramOS](/en/guide/updates/). |
| Not enough free space | The computer says which drive has how much free and how much it needs. Delete files you do not need or move them to another drive, empty the trash, and try again. Setting up Timeshift on another drive also saves space. |
| No room for the copy of the system | Without a way back the computer does not upgrade. Free some space, or set up Timeshift with another drive, and try again. |
| Not enough space in /boot | This partition holds the Linux kernel, the core of the system. Remove some old kernels and try again. |
| Not enough space in the start-up partition /boot/efi | It holds the files that start the computer, sometimes Windows' as well, so do not delete anything there yourself. Open **Feedback & Help** and write to us. |
| The NVIDIA card needs the driver 470 or older | These are older cards such as the GT 710 or GT 730. CaramOS 2 has no driver for them, so the computer stays on CaramOS 1.7, which gets security updates until April 2029. |
| A driver was added separately and CaramOS 2 has no new version of it | For example a Wi-Fi or graphics driver installed by hand. The computer names it. Remove it if you no longer need it, or install the version for Ubuntu 26.04, and try again. |
| Drivers that do not work with the Linux kernel of CaramOS 2 yet | The computer names them. If it is a Wi-Fi or graphics driver you need, stay on CaramOS 1.7. If you no longer use it, remove it and try again. |
| Packages are held at their old version | The computer names them and gives the command that releases them. Release them and try again. |
| An outside software source has nothing for CaramOS 2 yet | The source is switched off during the upgrade; switch it back on when it has a new version. If apps from that source cannot be kept on CaramOS 2, the computer names them, and you choose between removing them and waiting. |
| Upgrading now would remove apps in use | The computer names them. Remove them if you no longer need them and try again, or wait until they have a version for CaramOS 2. |
| An installation of software was left unfinished | The computer names the packages and gives the command that finishes it. Run it and try again. |
| A student computer of a lab with Veyon | This does not stop it. A student computer is never invited by itself; whoever has the administrator password upgrades it as in [section 1](#section-1), otherwise it stays on CaramOS 1.7. |
| The computer holds Veyon 4.7 (the old version) | CaramOS 2 cannot install it. Open App Center and install “Veyon 4.11 (bản mới)”: the room's name, its code and the paired computers stay. Teach a few lessons with it, then try again. |
| The lab uses Epoptes | CaramOS 2 no longer has Epoptes. The whole lab moves to Veyon first, on CaramOS 1.7: on the teacher's computer, open Computer Lab, choose “Stop being the teacher's computer” and set it up again with Veyon; on each student's computer, open Computer Lab and choose “Pair again”. |
| The computer starts with the old control groups (cgroup v1) | CaramOS 2 cannot run that way. The computer names the setting to take out of /etc/default/grub. Take it out, run `sudo update-grub`, restart and try again. |
| The computer runs from a USB stick or a disc | Start the system on its own drive and try again. |
| An encrypted home folder whose owner has not logged in | This does not stop the upgrade, but the computer cannot look at that folder first. Ideally its owner logs in once before the upgrade. |
| The computer uses neither Cinnamon nor Xfce | CaramOS 2 comes in these two editions only. |
| The system below is not Linux Mint 22.3, or the change from Linux Mint is not finished | The computer cannot be upgraded this way. If the change is not finished, open “Convert to CaramOS” from the menu and let it finish; otherwise open **Feedback & Help** and write to us. |

Computers that use VirtualBox, or a screen connected over USB (DisplayLink), cannot be upgraded for now: their drivers do not work with the Linux kernel of CaramOS 2 yet. The computer says so when it looks, before it downloads anything.

## 3. Going back to CaramOS 1.7

The way back is kept for 30 days after the upgrade. Going back puts the system back exactly as it was before, in about 10 to 30 minutes. The documents in your home folder (including those made after the upgrade), accounts, passwords and Wi-Fi stay. Apps, printers and computer-wide settings added after the upgrade do not come back: the computer keeps them aside for 30 days, so write to us if you need something from them.

- **The computer works:** open the Update Center, click **View** next to **Go back to CaramOS 1.7**, then **Go back to CaramOS 1.7…** in the window that opens, confirm, and let the computer restart.
- **CaramOS 2 does not start:** in the list shown when the computer starts, choose **Back to CaramOS 1.7**.
- **The upgrade did not finish after three starts:** on the start-up screen, press **2** to go back to CaramOS 1.7.

The way back is a Timeshift snapshot if you had set up Timeshift, otherwise a copy that the computer keeps itself; you go back the same way. After 30 days the computer deletes it to get the space back.

## 4. Moved to Linux Mint 27 with Linux Mint's own tool

Linux Mint's own upgrade tool does not know about the parts of CaramOS. A computer moved with it usually loses Vietnamese typing and much of CaramOS. Since 1.7.0.2, CaramOS blocks that tool, but a computer that ran it before is still affected.

On such a computer the Update Center says that CaramOS does not update there any more. Please do not run any more upgrade commands. To get CaramOS back, open Timeshift and restore a snapshot from before the upgrade. If there is none, open **Feedback & Help** and write to us.

## 5. Installing CaramOS 2 instead of upgrading

You can also install CaramOS 2 from a USB stick, as for a first installation. That erases the system drive, so copy every file you want to keep to another drive first. Apps you added, printers, saved Wi-Fi networks and other settings have to be set up again.

On a computer with an older NVIDIA card (driver 470 or older), install CaramOS 1.7 instead. The download page has both.
