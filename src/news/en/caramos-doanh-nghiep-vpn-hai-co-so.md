---
title: Manage two offices with CaramOS Business: connect over VPN or Tailscale
seoTitle: CaramOS Business for two offices: VPN or Tailscale setup
description: Link a second office over a router VPN, Tailscale, or a single-machine VPN, then add the new computers to CaramOS Business with an enrolment file.
date: 2026-12-08
image: /assets/news/caramos-business-two-offices-linked.webp
imageSize: 1600x1040
imageAlt: Seen from above: the admin desk at the main office joined by a green cable channel to a desk of three employee machines at office 2. Below: Manage machines at two offices, connect over a VPN or Tailscale
category: Guide
tags: CaramOS Business, VPN, Tailscale, site-to-site, managing computers across offices, enrolment file
---

Computers at a second office cannot see the admin machine at your main office, because the 6-digit pairing code only searches one local LAN and stops at the router. To manage both places together, link the two offices over a private network and add the new computers with an **enrolment file** that already holds the admin machine's address. Below, we walk through three ways to connect your offices so you can pick the one that fits your setup.

## Choose how to connect the offices

- **Option 1: VPN between the two routers (site-to-site).** Best for long-term use if both offices have static IPs, VPN-capable routers, and an IT person or installer to set them up. Every device at both sites can reach every other, NAS and printers included.
- **Option 2: Tailscale.** Best for a quick setup without touching the routers. You install Tailscale on the admin machine and each computer at the second office; the admin machine must stay on.
- **Option 3: VPN on the admin machine only.** Best when the second office's router supports dial-in VPN for single computers, while the main office's router cannot do VPNs. You edit one line in the enrolment file.

## Before you start

This guide uses `192.168.1.5` for the admin machine's IP, `192.168.1.0/24` for the main office LAN, and `192.168.2.x` for the second office. Replace them with your company's real numbers.

1. **Use different IP ranges at each office**, such as `192.168.1.x` at the main office and `192.168.2.x` at the second. If they match, change one office first.
2. **Find the admin machine's IP:** open Terminal (Ctrl+Alt+T) on the admin machine, type `hostname -I`, and press Enter. The first number is its IP.
3. **Reserve that IP on the main office's router** (DHCP reservation, or "static IP by MAC"). Second-office computers connect to the address in the enrolment file and cannot find the admin machine if its IP changes.

## Option 1: VPN between the routers

Your network administrator or network installer handles this part. Common business routers like DrayTek, MikroTik, and TP-Link Omada have it built in.

1. On each router, create a **site-to-site VPN** (or LAN-to-LAN) using **IPsec (IKEv2)** or **WireGuard**.
2. Set the remote gateway to the other office's static IP, and the remote network to the other office's LAN range.
3. Allow traffic between the two LAN ranges. At minimum, second-office computers must reach the admin machine on **TCP 47022** (management) and **TCP 5501** (remote help).

Next, skip ahead to **Check the connection**.

## Option 2: Tailscale

Tailscale links computers over the Internet via encrypted WireGuard tunnels, letting the admin machine share the main office's LAN with the second office.

> Tailscale is a third-party service. Its free plan has limits and business terms may differ; check the pricing and terms on tailscale.com before relying on it long-term.

**Step 1: create a company account.** Go to tailscale.com and sign up with your **company's** Google or Microsoft account. Every machine signs in with it.

**Step 2: install Tailscale** on the admin machine and each computer at the second office. Open Terminal, paste this command, press Enter, and type the computer's password:

```
wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.noarmor.gpg | sudo tee /usr/share/keyrings/tailscale-archive-keyring.gpg >/dev/null && wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.tailscale-keyring.list | sudo tee /etc/apt/sources.list.d/tailscale.list >/dev/null && sudo apt-get update && sudo apt-get install -y tailscale
```

**Step 3: share the main office LAN.** On the admin machine, run this command (change `192.168.1.0/24` to your main office's LAN range):

```
echo 'net.ipv4.ip_forward = 1' | sudo tee /etc/sysctl.d/99-tailscale.conf >/dev/null && sudo sysctl -p /etc/sysctl.d/99-tailscale.conf && sudo tailscale up --advertise-routes=192.168.1.0/24
```

Open the `https://login.tailscale.com/...` link it prints and sign in with the company account.

**Step 4: connect each second-office computer.** Run this command on each machine, open the printed link, and sign in with the **same account**:

```
sudo tailscale up --accept-routes
```

**Step 5: approve the route.** At `login.tailscale.com/admin/machines`, click **…** on the admin machine's row, choose **Edit route settings…**, tick `192.168.1.0/24`, and click **Save**.

**Step 6: disable key expiry.** On the same page, click **…** on each machine's row and choose **Disable key expiry**. Without this, a machine drops off after about six months and has to sign in again.

Notes:
- **Keep the admin machine on:** it is the doorway into your main office. When it is off, the second office cannot reach your main office's NAS or servers either.
- If the ufw firewall is on on the admin machine (CaramOS leaves it off), run `sudo ufw route allow in on tailscale0`.

## Option 3: VPN on the admin machine only

Here, the routers do not connect to each other. Instead, the admin machine at the main office dials into the second office's router over VPN (receiving, say, `10.0.0.200`).

1. On the second office's router, create a VPN account for the admin machine and **give it a fixed VPN IP**, such as `10.0.0.200`.
2. On that router, allow computers on the second office's LAN to reach this address on TCP 47022 and 5501.
3. On the admin machine, add the VPN connection with the router's details and turn it on.
4. Run `hostname -I` on the admin machine to confirm: the extra address shown is its VPN IP (for example, `10.0.0.200`).

Notes:
- **Keep the admin machine on and connected to the VPN.** If the VPN drops, second-office machines lose contact, then reconnect within 5 minutes once it is back.
- **Edit the enrolment file:** `admin_url` defaults to the admin machine's LAN IP (such as `http://192.168.1.5:47022`), which the second office cannot reach. When creating the file below, change that line to the VPN IP:

```
"admin_url": "http://10.0.0.200:47022",
```

![The caramos-business-enroll.json file open in Text Editor, with the admin_url line changed to http://10.0.0.200:47022](/assets/news/caramos-doanh-nghiep-tep-ghep-may-admin-url.webp 650x224)

Editing this line is safe: when joining, the employee machine still checks that the reply comes from the admin machine that made the file. We tested this on two CaramOS machines: pairing failed with the original file, and worked right away with company settings applied once we changed the address.

## Check the connection

On a computer at the second office, open Terminal and run these two commands (replace `192.168.1.5` with the admin machine's IP, or its VPN IP for Option 3):

```
ping -c 3 192.168.1.5
```

You should see 3 replies. If none appear, the link between offices is not working yet.

```
wget -qO- -T 5 http://192.168.1.5:47022/caramos-business/v1/hello
```

You should see a line starting with `{"name":` and the admin machine's name. If nothing comes back:

- **Option 1:** the VPN or router firewall is blocking port 47022.
- **Option 2:** the route in Step 5 is not approved, or this machine has not run the command with `--accept-routes`.
- **Option 3:** the admin machine's VPN is off, or the second office's router blocks LAN access to the VPN IP.

## Create a Cơ sở 2 department

1. On the admin machine, open **CaramOS Business** and go to **Departments**.
2. Click **Add a department…** and name it, for example, "Cơ sở 2" (second office).

At the top of each settings page, **Applies to** targets this department alone. For a local printer at the second office, open **Printers**, click **Add…**, and type the network printer's IP.

## Add the second office's machines with an enrolment file

The 6-digit code only works on one LAN, so computers at the second office join with a file.

![The CaramOS Business window on the admin machine with the Make an enrolment file dialog for the Cơ sở 2 department, working for 1 day and adding 2 machines](/assets/news/caramos-doanh-nghiep-vpn-hai-co-so.webp 1144x764)

1. On the admin machine, go to **Employee machines**, click **Add machines**, then **Make an enrolment file…**.
2. Pick the **Cơ sở 2** department, set it to work for **1** day, and set the machine count to match what you need (for example, **2**).
3. Click **Choose where to save…**, pick a folder (such as Desktop), keep `caramos-business-enroll.json`, and click **Save**.
4. For Option 3, open the file in Text Editor, change `admin_url` to the VPN IP as shown above, and save it.
5. Copy the file to the computer at the second office via USB or Zalo.
6. On that computer, open **CaramOS Business** (it finds the file automatically on USB; if downloaded, click **Choose a file…**).
7. Click **Join with this file…**, check that the admin machine's name is your company's, click **Join**, and type the password.
8. Once joined, **delete the file** from the USB drive, Zalo, and Downloads.

> Anyone with this file can add machines until it expires or is used up. To stop it sooner, click **Withdraw** on the **Add machines** page.

## What works once the offices are connected

- **Works like one office:** company policies (wallpaper, browser, USB, Wi-Fi, apps, and more), locking, messages, restarts, updates, remote help, support tickets, inventory, and reports.
- **Depends on link speed:** server folders and shared drives. If the connection is slow, turn this off for the Cơ sở 2 department.
- **Same office only:** **Find on the network** on the Printers page. For a printer at the other office, click **Add…** and enter its IP.
- **Does not work:** waking machines remotely with **Power schedule**, because wake-up signals stay within one LAN.

## Do not open port 47022 to the Internet

Avoid port-forwarding port 47022 on the admin machine to the Internet to skip a VPN:

- Data on port 47022 is unencrypted, so outsiders could read your company's settings in transit.
- Your admin machine is exposed to anyone probing the Internet.
- Remote help and server folders still will not work.

Stick with one of the three options above. If you need a hand connecting your offices or adding machines, [get in touch](/en/contact/) with us.
