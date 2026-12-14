'use strict';
  QCUI.init();
  QC.start(p => { const pc = Math.round(p * 100); document.getElementById('load-fill').style.width = pc + '%'; document.getElementById('load-track').setAttribute('aria-valuenow', pc); })
    .then(() => { document.getElementById('loading').hidden = true; QCUI.showMenu(); })
    .catch(e => {
      document.getElementById('load-label').hidden = true; document.getElementById('load-track').hidden = true;
      document.getElementById('load-error').textContent = 'Could not load the game files. Make sure every file from the zip was extracted into the same folder, then reload.';
      console.error(e);
    });
