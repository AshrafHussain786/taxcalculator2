/* Behaviour of the "pdf-to-csv" tool (moved out of the HTML page). */
      function handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
          document.getElementById('fileInfo').innerText = `Selected File: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
        }
      }
      
      async function convertPDF() {
        const fileInput = document.getElementById('pdfFile');
        if (!fileInput.files.length) {
          alert('Please select a PDF file first.');
          return;
        }
        
        document.getElementById('loading').classList.remove('hidden');
        const file = fileInput.files[0];
        const reader = new FileReader();
        reader.readAsArrayBuffer(file);
        
        reader.onload = async function () {
          const pdfData = new Uint8Array(reader.result);
          const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
          let csvContent = "";
          
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            
            const textItems = textContent.items.map(item => item.str);
            csvContent += textItems.join(",") + "\n";
          }
          
          const blob = new Blob([csvContent], { type: 'text/csv' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = file.name.replace(/\.pdf$/, '.csv');
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          
          document.getElementById('convertedFileInfo').innerText = `Converted File Size: ${(blob.size / 1024).toFixed(2)} KB`;
          document.getElementById('loading').classList.add('hidden');
        };
      }
    
