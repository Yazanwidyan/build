function stripImports(code) {
  return code
    .replace(/^import\s+.*from\s+['"][^'"]+['"]\s*;?\s*\n?/gm, "")
    .replace(/^import\s+['"][^'"]+['"]\s*;?\s*\n?/gm, "")
    .replace(/^export\s+default\s+/gm, "")
    .replace(/^export\s+/gm, "")
    .trim();
}

export function buildPreviewHTML(files) {
  const jsxContent =
    files["index.jsx"] ||
    files[Object.keys(files).find((k) => k.endsWith(".jsx"))] ||
    "";
  const cssContent =
    files["styles.css"] ||
    files[Object.keys(files).find((k) => k.endsWith(".css"))] ||
    "";

  const cleanedJsx = stripImports(jsxContent);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    #root { width: 100%; min-height: 100vh; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
    ${cssContent}
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel" data-type="module">
    const {
      useState, useEffect, useRef, useCallback, useMemo,
      useReducer, useContext, createContext, memo, forwardRef,
      Fragment, StrictMode
    } = React;

    ${cleanedJsx}

    const rootEl = document.getElementById('root');
    if (typeof App !== 'undefined') {
      ReactDOM.createRoot(rootEl).render(React.createElement(App));
    } else {
      rootEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#0a0a0f;color:rgba(255,255,255,0.5);font-family:sans-serif;font-size:1rem">No App component found</div>';
    }
  </script>
</body>
</html>`;
}
