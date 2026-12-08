---
title: Run two offices with CaramOS Business: connect them over a VPN or Tailscale
seoTitle: CaramOS Business across two offices: connect with a VPN
description: Opening a second office? Connect the two over a VPN between routers, over Tailscale, or with a VPN on the admin machine only, then add the new machines with an enrolment file.
date: 2026-12-08
image: /assets/news/caramos-business-main-office-office-2.webp
imageSize: 1600x1040
imageAlt: The main office (admin machine 192.168.1.5) linked to office 2 (employee machines 192.168.2.x) by a locked VPN or Tailscale line. Below: Manage machines at two offices, connect over a VPN or Tailscale
category: Guide
tags: CaramOS Business, VPN, Tailscale, site-to-site, managing computers across offices, enrolment file
---

CaramOS Business manages the computers on one local network. When you pair with the 6-digit code, the employee machine asks the whole LAN where the admin machine is. That question does not cross a router into another office, so machines at a second office cannot see an admin machine at the main one.

The fix is to join the two offices into one private network, then add the machines at the second office with an **enrolment file**. The file carries the admin machine's address, so the employee machine does not have to look for it. Below are three ways to connect the offices; pick the one that suits your company.

## Before you start

In this guide `192.168.1.5` is the admin machine's IP, `192.168.1.0/24` is the main office's LAN and `192.168.2.x` is the second office's. Use your company's own numbers.

1. **The two offices need different IP ranges**, for example `192.168.1.x` at the main office and `192.168.2.x` at the second. If they are the same, change one office first.
2. **Keep the admin machine's IP fixed.** On the admin machine, open a Terminal (Ctrl+Alt+T), type `hostname -I` and press Enter; the first number is its IP. On the main office's router, reserve that address for the admin machine (DHCP reservation, or "static IP by MAC"). Machines at the second office connect to the address in the enrolment file, and they cannot find the admin machine again if it changes.

## Pick a way to connect the offices

- **Example 1, a VPN between the two routers (site-to-site):** every device at both offices can reach every other, the NAS and printers included. You need routers with a VPN feature and a static IP at both offices. This is the one to choose for the long run.
- **Example 2, Tailscale:** nothing changes on the routers. Tailscale goes on the admin machine and on each machine at the second office. Quick to set up, but the admin machine has to stay on.
- **Example 3, a VPN on the admin machine only:** for when the second office's router already lets single computers dial in over a VPN and the main office's router cannot do VPNs. You change one line in the enrolment file.

## Example 1: a VPN between the routers

Your network administrator or the company that set up your network does this part. Common business routers such as DrayTek, MikroTik and TP-Link Omada have it built in.

1. On each router, create a **site-to-site VPN** (also called LAN-to-LAN) of type **IPsec (IKEv2)** or **WireGuard**. The remote gateway is the other office's static IP; the remote network is the other office's LAN range.
2. Allow traffic between the two LAN ranges. At the least, machines at the second office must reach the admin machine on **TCP 47022** (management) and **TCP 5501** (remote help).

Then go on to **Check the connection** below.

## Example 2: Tailscale

Tailscale connects computers over the Internet through encrypted WireGuard links. The admin machine shares the main office's LAN with the machines at the second office.

> Tailscale is a service run by another company. Its free plan has limits, and its terms for businesses may differ; read the pricing and terms on tailscale.com before you rely on it.

**Step 1: make an account.** Go to tailscale.com and sign up with your **company's** Google or Microsoft account. Every machine signs in with this account.

**Step 2: install Tailscale** on the admin machine and on each machine at the second office. Open a Terminal, paste the command below, press Enter and type the computer's password:

```
wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.noarmor.gpg | sudo tee /usr/share/keyrings/tailscale-archive-keyring.gpg >/dev/null && wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.tailscale-keyring.list | sudo tee /etc/apt/sources.list.d/tailscale.list >/dev/null && sudo apt-get update && sudo apt-get install -y tailscale
```

**Step 3: on the admin machine**, run this command. Change `192.168.1.0/24` to the main office's LAN range.

```
echo 'net.ipv4.ip_forward = 1' | sudo tee /etc/sysctl.d/99-tailscale.conf >/dev/null && sudo sysctl -p /etc/sysctl.d/99-tailscale.conf && sudo tailscale up --advertise-routes=192.168.1.0/24
```

It prints a `https://login.tailscale.com/...` link. Open it and sign in with the company account.

**Step 4: on each machine at the second office**, run the command below, open the link it prints and sign in with the **same account**.

```
sudo tailscale up --accept-routes
```

**Step 5: in the Tailscale admin console** (`login.tailscale.com/admin/machines`):

1. On the admin machine's row, press the **…** button, choose **Edit route settings…**, tick `192.168.1.0/24` and press **Save**.
2. On each machine's row, press **…** and choose **Disable key expiry**. Without this, a machine drops off after about six months and has to sign in again.

If the firewall (ufw) is on on the admin machine (CaramOS leaves it off), allow forwarding from Tailscale with `sudo ufw route allow in on tailscale0`.

The admin machine is the way into the main office's network, so **it has to stay on**. When it is off, machines at the second office cannot reach the NAS or servers at the main office either.

## Example 3: a VPN on the admin machine only

Here the routers are not connected to each other. The second office's router lets single computers dial in over a VPN, and the admin machine at the main office dials in to it. In this example, the second office's router gives the admin machine the VPN address `10.0.0.200`.

1. On the second office's router, make a VPN account for the admin machine and **give it a fixed VPN IP**, for example `10.0.0.200`. Let the machines on that office's LAN reach this address on TCP 47022 and 5501.
2. On the admin machine, add a VPN connection with the details from the router and turn it on. While the VPN is on, `hostname -I` shows one more address: the machine's VPN IP, for example `10.0.0.200`.
3. The admin machine has to **stay on and stay connected to the VPN**. If the VPN drops, machines at the second office lose contact; once it is back, they reconnect within 5 minutes.

The `admin_url` line of the enrolment file holds the admin machine's LAN address, for example `http://192.168.1.5:47022`. Machines at the second office cannot reach it, so when you make the enrolment file, change that line to the VPN IP:

```
"admin_url": "http://10.0.0.200:47022",
```

![The caramos-business-enroll.json file open in Text Editor, with the admin_url line changed to http://10.0.0.200:47022](/assets/news/caramos-doanh-nghiep-tep-ghep-may-admin-url.webp 650x224)

Changing this line is safe: when it joins, the employee machine still checks that the answer comes from the admin machine that made the file. We ran this example on two CaramOS machines: with the original file the employee machine could not join; with the address changed it joined at once and received the company's settings.

## Check the connection

On a machine at the second office, open a Terminal and run the two commands below one after the other. Replace `192.168.1.5` with the admin machine's IP; for example 3, use its VPN IP.

```
ping -c 3 192.168.1.5
```

You should see 3 replies. If there are none, the link between the offices is not working yet.

```
wget -qO- -T 5 http://192.168.1.5:47022/caramos-business/v1/hello
```

You should get one line that starts with `{"name":` and the admin machine's name. If nothing comes back:

- example 1: the VPN or the router's firewall is blocking port 47022;
- example 2: the route in step 5 has not been approved, or the machine has not run the command with `--accept-routes`;
- example 3: the VPN on the admin machine is off, or the second office's router does not let its LAN reach the VPN IP.

## Make a Cơ sở 2 department

On the admin machine, open **CaramOS Business**, go to **Departments**, press **Add a department…** and name it, for example, "Cơ sở 2" (second office).

At the top of each settings page, **Applies to** lets you pick this department on its own. For example, give the second office its own printer: on the **Printers** page, press **Add…** and type the network printer's IP.

## Add the second office's machines with an enrolment file

The 6-digit code only works when both machines are on the same LAN. Machines at the second office join with a file.

![The CaramOS Business window on the admin machine with the Make an enrolment file dialog for the Cơ sở 2 department, working for 1 day and adding 2 machines](/assets/news/caramos-doanh-nghiep-vpn-hai-co-so.webp 1144x764)

1. On the admin machine, go to **Employee machines**, press **Add machines**, then **Make an enrolment file…**. Pick the **Cơ sở 2** department, set it to work for **1** day, and let it add exactly as many machines as you need, for example **2**. Press **Choose where to save…**, pick a folder (the Desktop, say), keep the name `caramos-business-enroll.json` and press **Save**. If you connected the offices as in example 3, open the file in Text Editor, change the `admin_url` line as shown above and save it.
2. Copy the file to the machine at the second office on a USB stick, or send it over Zalo.
3. On that machine, open **CaramOS Business**. From a USB stick, the window finds the file by itself; for a downloaded file, press **Choose a file…**. Press **Join with this file…**, check that the admin machine's name is your company's, press **Join** and type the password.
4. When they have joined, **delete the file** from the USB stick, Zalo and Downloads. Anyone who has the file can add machines to the company until it expires or is used up; to stop it sooner, press **Withdraw** on the **Add machines** page.

## What works once the offices are connected

- **Works as if in one place:** company policies (wallpaper, browser, USB, Wi-Fi, apps and so on), locking machines, sending messages, restarting, updating, remote help, support tickets, inventory and reports.
- **Works, at the speed of the link between offices:** folders on the server and shared drives. If the link is slow, turn this off for the Cơ sở 2 department.
- **Sees only its own office:** **Find on the network** on the Printers page. For a printer at the other office, press **Add…** and type its IP.
- **Does not work:** turning machines on remotely with the **Power schedule**, because the wake-up signal only travels within one LAN.

## Do not open port 47022 to the Internet

It can look quicker to open (port forward) the admin machine's port 47022 to the Internet and skip the VPN. Data on this port is not encrypted, so on its way across the Internet outsiders could read your company's settings. The admin machine would also be open to anyone on the Internet who probes it, and remote help and server folders still would not work. Use one of the three ways above.

If you need a hand connecting the offices or adding machines, [get in touch](/en/contact/).
