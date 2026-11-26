# Jupyter Notebook Web Template 🪐

A clean, turnkey template for integrating interactive **Jupyter Notebooks** into any web application, LMS, documentation site, or developer tool.

Runs Python **100% in the browser** using **WebAssembly (Pyodide)** and deploys to **Cloudflare Pages** with zero backend infrastructure, zero cloud server costs, and instant global edge caching.

---

## ✨ Features

- **Zero-Backend Architecture:** Powered by [JupyterLite](https://github.com/jupyterlite/jupyterlite) and [Pyodide](https://pyodide.org/). Python code runs entirely inside the visitor's browser thread via WebAssembly.
- **Scientific Stack Out of the Box:** Pre-configured with **NumPy**, **Pandas**, **Matplotlib**, and **SymPy** for computational and visual workflows.
- **Clean Embedding Template:** Includes a responsive top toolbar with a notebook switcher, fullscreen toggle, standalone view, and direct `.ipynb` download.
- **Drop-in `<iframe>` Support:** Easily embed the notebook into React, Vue, Svelte, Next.js, or static HTML pages.
- **Cloudflare Pages Ready:** Pre-configured `_headers` file ensures optimal HTTP caching for WebAssembly binaries and JavaScript bundles.

---

## 📁 Repository Structure

```text
├── index.html                   # Main template interface embedding the notebook
├── _headers                     # Cloudflare Pages edge caching and MIME types
├── 404.html                     # Custom fallback error page
├── jupyter-lite.json            # JupyterLite runtime configuration
├── manifest.webmanifest         # PWA web manifest
├── package.json                 # Project scripts and metadata
├── files/                       # Pre-loaded starter notebooks
│   ├── welcome.ipynb            # Introduction & quickstart tutorial
│   └── data_science_demo.ipynb  # Pandas & Matplotlib analysis demo
├── api/
│   └── contents/all.json        # Virtual file system directory index
├── notebooks/                   # Core JupyterLite Notebook UI application
├── build/                       # Compiled JupyterLab and Lumino runtime assets
├── extensions/                  # Federated plugins (Pyodide kernel, syntax highlighting)
└── static/                      # Pyodide WebAssembly binaries & Python standard library
```

---

## 🚀 Quick Start (Local Development)

Because WebAssembly and Service Workers require a secure origin (`http://localhost` or `https://`), serve the directory using any local HTTP server:

### Option A: Using Node (Recommended)
```bash
npx serve .
```

### Option B: Using Python
```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser. The Pyodide kernel will initialize automatically on the first cell execution.

---

## 🧩 Embedding into Your Own Website

You can embed this notebook workspace into any web page or dashboard with a standard HTML `<iframe>`:

```html
<iframe
  src="https://your-pages-subdomain.pages.dev/notebooks/index.html?path=welcome.ipynb"
  width="100%"
  height="720px"
  frameborder="0"
  allow="cross-origin-isolated"
></iframe>
```

### URL Parameters
- `path`: Name of the notebook file located in `files/` (e.g. `path=data_science_demo.ipynb`).
- Direct access to the standalone notebook view is available at `/notebooks/index.html?path=<filename>`.

---

## 📝 Adding Your Own Pre-loaded Notebooks

1. Save your `.ipynb` notebook file inside the `files/` directory (e.g., `files/my_project.ipynb`).
2. Add an entry to `api/contents/all.json` under `"content"`:
   ```json
   {
     "name": "my_project.ipynb",
     "path": "my_project.ipynb",
     "type": "notebook",
     "writable": true
   }
   ```
3. (Optional) Add your notebook as an option in `index.html`'s `<select id="notebookSelector">`.

---

## ☁️ Deploying to Cloudflare Pages

### Direct Deployment with Wrangler CLI
```bash
# 1. Log in to Cloudflare (one-time)
npx wrangler login

# 2. Deploy the current folder
npx wrangler pages deploy . --project-name=jupyter-notebook-template
```

### Git Integration (Continuous Deployment)
1. Push this repository to GitHub.
2. In the **Cloudflare Dashboard** → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Select this repository:
   - **Framework preset:** `None`
   - **Build command:** (leave blank)
   - **Build output directory:** `/` (or root)
4. Click **Save and Deploy**. Any subsequent `git push` to `main` will automatically trigger an edge deployment.

---

## 📄 License

- Template code: [MIT](LICENSE)
- JupyterLite & Pyodide: Distributed under the Modified BSD License.
