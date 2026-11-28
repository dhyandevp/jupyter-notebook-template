# JupyterLite Web Integration

A lightweight web integration template embedding in-browser Jupyter notebooks using Pyodide (WebAssembly) and Cloudflare Pages.

- **Live Demo:** [https://jupyterexam.pages.dev](https://jupyterexam.pages.dev)
- **GitHub:** [https://github.com/dhyandevp/jupyter-notebook-template](https://github.com/dhyandevp/jupyter-notebook-template)

Python executes entirely client-side inside the browser. No remote kernel servers, containers, or backend infrastructure are required.

## Features

- **Client-Side Execution:** Runs Python code locally via Pyodide and WebAssembly.
- **Pre-installed Scientific Libraries:** Includes NumPy, Pandas, Matplotlib, and SymPy.
- **Embedding Support:** Embeddable into web apps, dashboards, and docs via standard `<iframe>`.
- **Static Hosting:** Fully static assets ready for Cloudflare Pages, Netlify, or GitHub Pages.

## Project Structure

```text
├── index.html                   # Host page embedding the notebook iframe
├── _headers                     # Cloudflare Pages caching rules for WASM assets
├── 404.html                     # Fallback error page
├── jupyter-lite.json            # Runtime configuration
├── manifest.webmanifest         # Web app manifest
├── package.json                 # Project scripts and dependencies
├── files/                       # Pre-loaded notebook files
│   ├── welcome.ipynb            # Environment check and basic plotting
│   └── data_science_demo.ipynb  # Pandas data aggregation example
├── api/contents/all.json        # Directory listing for the virtual filesystem
├── notebooks/                   # JupyterLite notebook application
├── build/                       # JupyterLab and Lumino compiled bundles
├── extensions/                  # Pyodide kernel extensions
└── static/                      # Pyodide WASM binaries and Python standard library
```

## Local Development

Serve the root directory with any local static HTTP server:

```bash
# Using Node.js
npx serve .

# Or using Python
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Embedding

To embed the notebook inside an existing application:

```html
<iframe
  src="https://your-domain.pages.dev/notebooks/index.html?path=welcome.ipynb"
  width="100%"
  height="700px"
  frameborder="0"
  allow="cross-origin-isolated"
></iframe>
```

### Parameters
- `path`: Name of the notebook in `files/` (e.g., `path=welcome.ipynb`).
- Standalone view: Directly accessible at `/notebooks/index.html?path=<filename>`.

## Adding Notebooks

1. Add your `.ipynb` file to the `files/` directory.
2. Register the file in `api/contents/all.json` under `"content"`:
   ```json
   {
     "name": "example.ipynb",
     "path": "example.ipynb",
     "type": "notebook",
     "writable": true
   }
   ```
3. (Optional) Add a tab entry to `index.html`'s `#tabsList`:
   ```html
   <button type="button" data-name="example.ipynb" data-path="example.ipynb" class="tab-btn h-full inline-flex items-center pt-[2px] text-neutral-500 hover:text-neutral-800 border-b-2 border-transparent cursor-pointer whitespace-nowrap transition-all">
     example.ipynb
   </button>
   ```

## Cloudflare Pages Deployment

Deploy using Wrangler:

```bash
npx wrangler pages deploy . --project-name=jupyterexam --branch=main
```

Or connect the repository to Cloudflare Pages:
- **Build command:** (none)
- **Output directory:** `/`

## License

- Template code: MIT
- JupyterLite & Pyodide: Modified BSD License
