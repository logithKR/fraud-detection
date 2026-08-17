# FraudGuard Sentinel — AI Fraud Campaign Pattern Detection & Early Warning System

> **Hexaware Hackathon 2026 Innovation Showcase**  
> Moving from *Level 1 Transaction Anomaly Detection* to *Level 2 Multi-Victim Campaign Pattern Detection* & Autonomous Pre-Debit Escrow Interception.

---

## 🌟 Overview & Architecture

Modern payment fraud operates as coordinated syndicates (fake task scams, investment schemes, digital arrest frauds) that target dozens of victims simultaneously through layered mule accounts. Traditional fraud engines evaluate transactions in isolation (**Level 1**), missing the broader network pattern.

**FraudGuard Sentinel** introduces **Level 2 Campaign Pattern Detection**:
1. **Correlates multi-victim signals** across time windows, shared device fingerprints, and mule velocity.
2. **Generates reusable Campaign Fingerprints** (e.g. Campaign #024: ₹40k-₹60k amount window, 10 AM-1 PM IST timing, shared VPN clusters).
3. **Dispatches Autonomous Sentinel Agents** using a 4-step DAG (`ISO 20022 Telemetry` ➔ `NetworkX Graph Traversal` ➔ `Cosine ML Similarity Model` ➔ `Pre-Debit Escrow Hold`).
4. **Protects Victims in Real-Time** via an interactive pre-debit security interstitial on the mobile banking/UPI app before fund authorization clears.

---

## 📦 What's Inside This Directory

| File | Description |
| :--- | :--- |
| **`index.html`** | Launch portal to switch between the Operations Dashboard and the 3-Phone Simulator. |
| **`campaign_dashboard.html`** | The full AI Fraud Campaign Radar & Early Warning Operations Command Center. |
| **`mobile_simulator.html`** | The 3-Phone interactive simulation: Phone 1 (Victim UPI App with Security Interstitial), Phone 2 (Safe Contact), Phone 3 (Mule Account freeze state). |

---

## 🚀 Key Features

### 1. 🎯 Operations Command Dashboard (`campaign_dashboard.html`)
- **Level 1 vs Level 2 Architecture Matrix**: Visual comparison of single-transaction vs collective campaign detection.
- **The 6 Ingestion Data Pillars**: Vertical tab selector on left + large animated signal extraction & live telemetry inspector on right:
  1. *Graph Topology (NetworkX Hop Velocity)*
  2. *Temporal Burst Signature*
  3. *Payment Payload & ISO 20022 Telemetry*
  4. *Device & IP Footprint (Shared VPN Cluster)*
  5. *Customer Baseline Deviation*
  6. *Transaction Stream Clustering*
- **Autonomous Sentinel Agent Sidebar Drawer**:
  - Crisp light/white theme design (`#FFFFFF`, `#F8FAFC`, `border-gray-200`).
  - **Zero Background Blur**: The dashboard smoothly pushes to the left (`margin-right: 460px` with CSS transitions) while the sidebar slides in.
  - Sequentially evaluates target victims with a 4-step DAG trace timeline.
  - Live customer row indicators: glowing evaluating badge (`🔄 AGENT EVALUATING`) ➔ green success flash (`🛡️ WARNED & PROTECTED`).

### 2. 📱 3-Phone Live UPI Payment Simulator (`mobile_simulator.html`)
- **Phone 1 (Victim — Rajesh V.)**: Interactive numpad, payee selection, and full-screen **Pre-Debit Interstitial Warning**.
- **Phone 2 (Safe Contact — Priya M.)**: Clean transfer receipt with animated balance update.
- **Phone 3 (Mule Account — Scammer/BEN002)**: Real-time hard-freeze lock state upon detection.
- **8-Step Guided Coachmark Tour**: Plain-English, step-by-step interactive onboarding for the jury.
- **Real-Time Cross-Window Synchronization**: Dispatched scan payments immediately show up in the dashboard queue with live timestamps via `BroadcastChannel('fraudguard-alerts')` and `localStorage`.

---

## 💻 Zero-Dependency Quickstart

No build tools or node modules required! Run with any static HTTP server or open directly in your browser:

### Option A: Python Built-in Server
```bash
# Inside this folder:
python3 -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

### Option B: Node.js Serve / NPX
```bash
npx serve .
```

### Option C: Direct File Execution
Double-click `index.html` to open directly in Google Chrome, Safari, or Microsoft Edge.

---

## 🔗 Live Demo Links
- **Portal Index**: [`index.html`](./index.html)
- **Campaign Dashboard**: [`campaign_dashboard.html`](./campaign_dashboard.html)
- **3-Phone Simulator**: [`mobile_simulator.html`](./mobile_simulator.html)

---

## 🏆 Hexaware Hackathon 2026 Submission
Developed by Team **FraudGuard Sentinel**  
Repository: [https://github.com/pratheep-bit/hexaware-hackathon](https://github.com/pratheep-bit/hexaware-hackathon)
