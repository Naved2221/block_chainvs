# 🚀 Blockchain Visualizer
Author: **Naved**

A visually rich, interactive blockchain simulator that shows how blocks, transactions, hashing, and mining work in real time.

---

## ✨ Features
- Live block generation with Proof‑of‑Work animation  
- Mempool visualization  
- Adjustable mining difficulty  
- Hash + Nonce inspection  
- Transaction flow simulation  
- Clean UI for demos & learning  

---

## 📦 Quick Start

```bash
git clone https://github.com/Naved2221/block_chainvs.git
cd block_chainvs

# If running with a simple server
npm install
npm run dev
```

Then open **http://localhost:3000**.

If the project is static (HTML/JS only), simply open **index.html**.

---

## 🧩 How It Works
1. New transactions enter the **mempool**.  
2. Miner builds a candidate block.  
3. Miner increases **nonce** until the hash meets difficulty.  
4. When successful, the block is added to the chain.  
5. UI animates the entire process.  

---

## 📂 Project Structure
```
block_chainvs/
├─ index.html
├─ src/
│  ├─ blockchain.js
│  ├─ miner.js
│  └─ ui.js
├─ styles/
│  └─ main.css
├─ assets/
│  ├─ banner.png
│  └─ demo.gif
└─ README.md
```

---

## 🧠 Customization Options
- Difficulty slider  
- Auto‑mine mode  
- Adjustable tx generation rate  
- Block interval customization  

---

## 🎨 Design Notes
- Color‑coded blocks  
- Smooth transitions using CSS/SVG  
- Mining animation powered by requestAnimationFrame  

---

## 🤝 Contributing
Pull requests are welcome.  
You can help by:
- Improving visual animations  
- Adding new consensus demos  
- Enhancing transaction simulation  

---

## 📝 License
MIT License  
© 2025 Naved

---

Made with ❤️ by **Naved**.
