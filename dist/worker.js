importScripts("pyodide.js");
const ready = loadPyodide();
onmessage = async ({ data }) => {
  try {
    const py = await ready;
    let log = [];
    py.setStdout({ batched: (s) => log.push(s) });
    const scope = py.toPy({});
    try {
      py.runPython(data, { globals: scope });
    } finally {
      scope.destroy();
    }
    postMessage(log.join("\n") || "✓ Done");
  } catch (e) {
    postMessage(String(e).split('File "<exec>"').pop().slice(-1200));
  }
};
