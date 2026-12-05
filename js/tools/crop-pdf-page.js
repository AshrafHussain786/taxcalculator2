/* Behaviour of the "crop-pdf-page" tool (moved out of the HTML page). */
    /**
     *  MAIN VARIABLES
     */
    const pdfjsLib = window['pdfjs-dist/build/pdf'];
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    // DOM refs
    const pdfInput      = document.getElementById('pdfInput');
    const pdfCanvas     = document.getElementById('pdfCanvas');
    const overlay       = document.getElementById('overlay');
    const canvasWrapper = document.getElementById('canvasWrapper');
    const ctxPdf        = pdfCanvas.getContext('2d');
    const ctxOverlay    = overlay.getContext('2d');
    const statusDiv     = document.getElementById('status');

    // Runtime data
    let pdfDocLib;          // pdf-lib document (for saving)
    let pdfPageSize = null; // { width, height } in PDF points (first page)
    let scaleFactor = 1;    // points per pixel (PDF points ➜ overlay pixels)
    let selection   = null; // {x, y, w, h} in overlay px

    // EVENTS
    pdfInput.addEventListener('change', handleFileSelect);
    document.getElementById('cropBtn').addEventListener('click', cropPdf);

    /**
     *  LOAD SELECTED PDF + SHOW FIRST PAGE AS PREVIEW
     */
    async function handleFileSelect() {
      // Reset state & UI
      selection = null;
      ctxOverlay.clearRect(0, 0, overlay.width, overlay.height);
      statusDiv.textContent = '';

      const file = pdfInput.files[0];
      if (!file) return;

      try {
        statusDiv.textContent = 'Loading preview…';

        // ➜ Render first page with pdf.js (for on‑screen preview only)
        const pdfjs = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
        const firstPage = await pdfjs.getPage(1);

        // Choose a render width that fits nicely (max 720 px)
        const viewportUnscaled = firstPage.getViewport({ scale: 1 });
        const desiredCSSWidth  = Math.min(720, viewportUnscaled.width); // px
        const renderScale      = desiredCSSWidth / viewportUnscaled.width;
        const viewport         = firstPage.getViewport({ scale: renderScale });

        // Set canvas buffer size (⚠ this affects internal coordinate system)
        pdfCanvas.width  = viewport.width;  // buffer px
        pdfCanvas.height = viewport.height; // buffer px

        // Mirror buffer size to overlay
        overlay.width  = viewport.width;
        overlay.height = viewport.height;

        // Match display size exactly to buffer → no scaling mismatch ✔
        pdfCanvas.style.width  = viewport.width + 'px';
        pdfCanvas.style.height = viewport.height + 'px';
        overlay.style.width    = viewport.width + 'px';
        overlay.style.height   = viewport.height + 'px';
        canvasWrapper.style.width = viewport.width + 'px';

        // Actually draw the PDF page into preview canvas
        await firstPage.render({ canvasContext: ctxPdf, viewport }).promise;

        statusDiv.textContent = 'Select an area to crop (drag on preview)…';

        // Store conversion data for later
        pdfPageSize = { width: viewportUnscaled.width, height: viewportUnscaled.height }; // original points
        scaleFactor = pdfPageSize.width / pdfCanvas.width; // points per overlay‑px

        // Load pdf-lib doc for final export
        pdfDocLib = await PDFLib.PDFDocument.load(await file.arrayBuffer());

      } catch (err) {
        console.error(err);
        statusDiv.textContent = 'Error loading PDF: ' + err.message;
      }
    }

    /**
     *  INTERACTIVE RECTANGLE SELECTION
     */
    let isDrawing = false;
    let startX = 0, startY = 0;

    overlay.addEventListener('mousedown', e => {
      if (!pdfDocLib) return;
      const rect = overlay.getBoundingClientRect();
      startX = e.clientX - rect.left;
      startY = e.clientY - rect.top;
      isDrawing = true;
      selection = null;
    });

    overlay.addEventListener('mousemove', e => {
      if (!isDrawing) return;
      const rect = overlay.getBoundingClientRect();
      const currX = e.clientX - rect.left;
      const currY = e.clientY - rect.top;

      ctxOverlay.clearRect(0, 0, overlay.width, overlay.height);
      ctxOverlay.strokeStyle = 'red';
      ctxOverlay.lineWidth   = 2;
      ctxOverlay.setLineDash([5, 3]);
      ctxOverlay.strokeRect(startX, startY, currX - startX, currY - startY);
    });

    window.addEventListener('mouseup', e => {
      if (!isDrawing) return;
      const rect = overlay.getBoundingClientRect();
      const endX = e.clientX - rect.left;
      const endY = e.clientY - rect.top;

      const x = Math.min(startX, endX);
      const y = Math.min(startY, endY);
      const w = Math.abs(endX - startX);
      const h = Math.abs(endY - startY);

      // Prevent zero‑size selection
      if (w < 5 || h < 5) {
        ctxOverlay.clearRect(0, 0, overlay.width, overlay.height);
        statusDiv.textContent = 'Selection too small – try again.';
        isDrawing = false;
        return;
      }

      selection = { x, y, w, h };
      isDrawing = false;

      // Draw final rectangle
      ctxOverlay.clearRect(0, 0, overlay.width, overlay.height);
      ctxOverlay.strokeStyle = 'red';
      ctxOverlay.lineWidth   = 2;
      ctxOverlay.setLineDash([5, 3]);
      ctxOverlay.strokeRect(x, y, w, h);

      statusDiv.textContent = 'Area selected. Click "Crop & Download".';
    });

    /**
     *  CROP & DOWNLOAD
     */
    async function cropPdf() {
      if (!pdfDocLib) {
        alert('Please load a PDF first.');
        return;
      }
      if (!selection) {
        alert('Please select an area on the preview by dragging.');
        return;
      }

      statusDiv.textContent = 'Cropping and generating PDF…';

      try {
        const { x, y, w, h } = selection;

        // Convert overlay px ➜ PDF points
        const left   = x * scaleFactor;
        const right  = (pdfCanvas.width  - (x + w)) * scaleFactor;
        const top    = y * scaleFactor;  // measured from top edge
        const bottom = (pdfCanvas.height - (y + h)) * scaleFactor;

        const cropW = pdfPageSize.width  - left - right;
        const cropH = pdfPageSize.height - top  - bottom;

        // Guard against negative dimensions
        if (cropW <= 0 || cropH <= 0) {
          throw new Error('Selected area is out of bounds.');
        }

        // Apply to every page
        pdfDocLib.getPages().forEach(page => {
          page.setCropBox(left, bottom, cropW, cropH);
          page.setMediaBox(left, bottom, cropW, cropH);
        });

        const bytes = await pdfDocLib.save();
        const blob  = new Blob([bytes], { type: 'application/pdf' });
        const url   = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'cropped.pdf';
        a.click();
        URL.revokeObjectURL(url);

        statusDiv.textContent = 'Done! Cropped PDF downloaded.';
      } catch (err) {
        console.error(err);
        statusDiv.textContent = 'Error: ' + err.message;
      }
    }
  
