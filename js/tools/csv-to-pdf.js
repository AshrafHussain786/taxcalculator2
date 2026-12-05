/* Behaviour of the "csv-to-pdf" tool (moved out of the HTML page). */
      let parsedData = [];
      let selectedFileName = "";

      function handleCSVFile(event) {
        const file = event.target.files[0];
        if (file) {
          selectedFileName = file.name;
          document.getElementById('fileInfo').innerText = `Selected File: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`;

          Papa.parse(file, {
            complete: function (results) {
              parsedData = results.data;
            },
            error: function (err) {
              alert("Failed to parse CSV: " + err.message);
            }
          });
        }
      }

      async function convertCSVtoPDF() {
        if (!parsedData.length) {
          alert("Please select a valid CSV file first.");
          return;
        }

        document.getElementById('loading').classList.remove('hidden');

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.autoTable({
          head: [parsedData[0]],
          body: parsedData.slice(1),
          styles: { fontSize: 10 },
          theme: 'grid'
        });

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = selectedFileName.replace(/\.csv$/, '.pdf');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        document.getElementById('convertedFileInfo').innerText = `Generated PDF Size: ${(pdfBlob.size / 1024).toFixed(2)} KB`;
        document.getElementById('loading').classList.add('hidden');
      }
    
