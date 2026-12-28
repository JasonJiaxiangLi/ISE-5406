/* Offline Python for the ISE 5406 lecture. Load the large bundle only on Run. */
(() => {
  'use strict';
  const url = new URL('runtime-bundle.js', document.currentScript.src);
  let bundle, worker, pending;
  function getBundle() {
    if (!bundle) {
      bundle = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url.href;
        script.onload = () => {
          if (script.pyWorkerBlob instanceof Blob) resolve(script.pyWorkerBlob);
          else reject(new Error('Invalid Python bundle. Rebuild the kernel directory.'));
          script.remove();
        };
        script.onerror = () => {
          script.remove();
          reject(new Error('Cannot load Python. Keep kernel/runtime-bundle.js beside runner.js.'));
        };
        document.head.appendChild(script);
      }).catch(error => { bundle = null; throw error; });
    }
    return bundle;
  }

  function finish(error, result) {
    if (!pending) return;
    const job = pending;
    pending = null;
    clearTimeout(job.timer);
    if (error) job.reject(error);
    else job.resolve(result);
  }

  function cancel(reason) {
    if (worker) worker.terminate();
    worker = null;
    finish(new Error(reason));
  }

  function start(blob) {
    const source = URL.createObjectURL(blob);
    let instance;
    try { instance = new Worker(source); }
    finally { URL.revokeObjectURL(source); }
    instance.onerror = event => {
      event.preventDefault();
      if (worker === instance) cancel(event.message || 'Python worker failed.');
    };
    instance.onmessage = ({data}) => {
      if (worker !== instance || !pending) return;
      if (data.fatal) return cancel(data.fatal);
      if (data.error) {
        const error = new Error(data.error);
        error.stdout = data.stdout;
        error.stderr = data.stderr;
        finish(error);
      } else finish(null, data);
    };
    return instance;
  }

  function run(code) {
    if (typeof code !== 'string') return Promise.reject(new TypeError('Python source must be text.'));
    if (pending) return Promise.reject(new Error('Python is busy. Stop the current run first.'));
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => cancel('Python exceeded 30 seconds. Check the loop and try again.'), 30000);
      const job = pending = {resolve, reject, timer};
      getBundle().then(blob => {
        if (pending !== job) return;
        if (!worker) worker = start(blob);
        worker.postMessage(code);
      }).catch(error => { if (pending === job) cancel(error.message); });
    });
  }
  window.lecturePython = Object.freeze({run, stop: () => cancel('Python execution stopped.')});
})();
