/* Behaviour of the "merge-pdf-files" tool (moved out of the HTML page). */
    const pdfInput  = document.getElementById('pdfInput');
    const fileList  = document.getElementById('fileList');
    const mergeBtn  = document.getElementById('mergeBtn');
    const statusDiv = document.getElementById('status');

    // Persistent array of selected File objects
    const selectedFiles = [];

    // Render list to UI
    function renderList() {
      fileList.innerHTML = selectedFiles.map((f, idx) =>
        `<li>${f.name}<button class="remove" data-idx="${idx}" title="Remove file">✕</button></li>`
      ).join('');
      statusDiv.textContent = selectedFiles.length ? 'Ready to merge.' : '';
    }

    // Handle file selection (adds to existing list)
    pdfInput.addEventListener('change', () => {
      const newFiles = Array.from(pdfInput.files);
      newFiles.forEach(f => {
        const duplicate = selectedFiles.some(sf => sf.name === f.name && sf.size === f.size && sf.lastModified === f.lastModified);
        if (!duplicate) selectedFiles.push(f);
      });
      pdfInput.value = ''; // allow same file to be selected again later if removed
      renderList();
    });

    // Handle remove buttons
    fileList.addEventListener('click', e => {
      if (e.target.classList.contains('remove')) {
        const idx = parseInt(e.target.dataset.idx, 10);
        selectedFiles.splice(idx, 1);
        renderList();
      }
    });

    // Merge action
    mergeBtn.addEventListener('click', async () => {
      if (selectedFiles.length < 2) {
        alert('Please select at least two PDF files.');
        return;
      }

      statusDiv.textContent = 'Merging… Please wait';

      try {
        const mergedPdf = await PDFLib.PDFDocument.create();

        for (const file of selectedFiles) {
          const bytes = await file.arrayBuffer();
          const srcDoc = await PDFLib.PDFDocument.load(bytes);
          const pages = await mergedPdf.copyPages(srcDoc, srcDoc.getPageIndices());
          pages.forEach(p => mergedPdf.addPage(p));
        }

        const mergedBytes = await mergedPdf.save();
        const blob = new Blob([mergedBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'merged.pdf';
        link.click();
        URL.revokeObjectURL(url);

        statusDiv.textContent = 'Done! Merged PDF downloaded.';
      } catch (err) {
        console.error(err);
        statusDiv.textContent = 'Error: ' + err.message;
      }
    });
  
