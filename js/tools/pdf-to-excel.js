/* Behaviour of the "pdf-to-excel" tool (moved out of the HTML page). */
    let selectedFile;

    function handleFileSelect(event) {
      selectedFile = event.target.files[0];
      if (selectedFile) {
        document.getElementById('fileInfo').innerText = `Selected File: ${selectedFile.name} (${(selectedFile.size / 1024).toFixed(2)} KB)`;
      }
    }

    async function convertPDFToExcel() {
      if (!selectedFile) {
        alert('Please select a PDF file first.');
        return;
      }

      document.getElementById('loading').classList.remove('hidden');

      const reader = new FileReader();
      reader.readAsArrayBuffer(selectedFile);

      reader.onload = async function () {
        const pdfData = new Uint8Array(reader.result);
        const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
        let allRows = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const strings = textContent.items.map(item => item.str);
          const lines = strings.join(' ').split(/\n|(?<=\d)\s+(?=\d)/); // crude row splitting

          lines.forEach(line => {
            const row = line.trim().split(/\s{2,}|\t|,|\s+/); // split by multiple spaces, tabs, or commas
            if (row.length > 1) allRows.push(row);
          });
        }

        // Create worksheet and workbook
        const ws = XLSX.utils.aoa_to_sheet(allRows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

        const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([wbout], { type: 'application/octet-stream' });

        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = selectedFile.name.replace(/\.pdf$/, '.xlsx');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        document.getElementById('convertedFileInfo').innerText = `Converted File Size: ${(blob.size / 1024).toFixed(2)} KB`;
        document.getElementById('loading').classList.add('hidden');
      };
    }
  
