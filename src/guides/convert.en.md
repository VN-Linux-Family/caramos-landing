## Which computers

Linux Mint 22, 22.1, 22.2 and 22.3, with the Cinnamon or the Xfce desktop.

Not sure what you have? Open a terminal (**Ctrl+Alt+T**) and run this. `RELEASE` is the version, `EDITION` the desktop.

```
cat /etc/linuxmint/info
```

On any other computer the package refuses to install and leaves everything alone:

| The computer runs | Why not, and what you can do |
|---|---|
| Linux Mint 21 or older | Upgrade it to Linux Mint 22 with Mint’s own upgrade tool, then open the file again. |
| Linux Mint 27 | CaramOS 1.7 can only convert Linux Mint 22. This release has to wait for CaramOS 2.0. |
| A Linux Mint 22 newer than 22.3 | The file on this page does not know that release yet. Look here again for a newer file. |
| The MATE edition, or another one | CaramOS comes with Cinnamon or Xfce. [Download the ISO]({iso}) and install it. |
| LMDE, the Linux Mint based on Debian | CaramOS 1.7 is based on Ubuntu. [Download the ISO]({iso}) and install it. |
| Another Linux | Only Linux Mint can be converted. [Download the ISO]({iso}) and install it. |
| A system that is not for 64-bit Intel or AMD processors | CaramOS exists for those only. If your processor is one of them, [download the ISO]({iso}) and install it. |
| CaramOS 1.7 or later | It is CaramOS already. |
| An older CaramOS, or a Linux Mint on which `install-caramos-ota.sh` was run | It already gets its updates from CaramOS. Open **CaramOS Update Center** for the latest version. |

The reason for a refusal stays on the screen for about five seconds. If you missed it, look in the notification tray (Cinnamon) or click **Details** in the window that installs the package.

## Download size and free space

| The computer runs | Download | Free disk space |
|---|---|---|
| Linux Mint 22.3 | about {newDownload} | about {newRoom} |
| Linux Mint 22, 22.1, 22.2 | about {oldDownload} | about {oldRoom} |

You see the exact numbers for your computer before you decide.

Linux Mint 22, 22.1 and 22.2 first move up to 22.3, with the steps of Mint’s own upgrade, which is why they download so much more. That upgrade removes `synaptic`, `apturl`, `gdebi` and `caribou` where they are installed. A package that another app of yours needs stays, and you are told which ones go before you say yes.

## Download and install

Installing the package changes nothing yet. It opens **Convert to CaramOS**, which asks you first.

### The quickest way

Open a terminal (**Ctrl+Alt+T**), paste this line, press Enter and type your password.

```
{oneLine}
```

It downloads the file, makes sure its checksum is right, installs the program and opens it. Your computer stays as it is until you say yes. To know what it runs before you run it, [read the script]({script}).

### With the mouse

Download [{file}]({url}), open it, click the install button and enter your password. Linux Mint 22.1, 22.2 and 22.3 open it with Captain, Linux Mint 22 with GDebi.

### Step by step in a terminal

```
wget {url}
sha256sum {file}
```

Go on only if the sum you see is exactly this one: `{sha256}`

```
sudo apt install ./{file}
```

If a single character differs, delete the file and download it again. Over ssh, run `sudo caramos-convert` as well, and the questions come in the terminal.

## A trial run comes first

1. **It looks at the computer:** the system, the software and every account. Anything in the way is named, so that you can fix it. Some accounts cannot be tried first, because their home folder is on a network drive or encrypted: the window gives their names and the reason before it asks you. If no account can be tried, the conversion does not start.
2. **It asks you.** You read what stays, what changes and which accounts cannot be tried first, and choose whether to make a Timeshift backup. **Later** changes nothing.
3. **It tries everything on a copy.** Once the download is done, the whole conversion runs on a throw-away copy of your system, for every account except those named in step 2. There is no way to skip this. If something goes wrong, it ends there, tells you what it was, and you still have the same Linux Mint.
4. **Then the real one,** without another question. If the power goes out in the middle, the next start finishes the job.
5. **Restart.** Each account gets the CaramOS look the first time it logs in after that. An account that was not tried is checked at that moment, and if something is in the way, its settings stay as they are.

Your documents, your photos, the apps you have (Flatpaks too) and the software sources you added stay. The look of every account, Vietnamese typing and the way updates arrive change. The old look settings are put aside so that you can bring them back.

## Going back to Linux Mint

A converted computer keeps these instructions in `/var/lib/caramos/before-caramos/CACH-QUAY-LAI.txt`. Here is the same text, for the day the desktop does not start. Where it says “this file”, it means that one.
