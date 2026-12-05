/* Behaviour of the "pdf-to-html" tool (moved out of the HTML page). */
      function convertPDF() {
        const pdfFile = document.getElementById("pdfFile").files[0];
        if (pdfFile) {
          const fileReader = new FileReader();
          fileReader.onload = function () {
            const typedarray = new Uint8Array(this.result);
            pdfjsLib.getDocument(typedarray).promise.then(function (pdf) {
              let htmlContent = "";
              const totalPages = pdf.numPages;
              const promises = [];
              for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
                promises.push(
                  pdf.getPage(pageNum).then(function (page) {
                    return page.getTextContent().then(function (textContent) {
                      const pageDiv = `<div class='p-4 border-b'><h2 class='text-lg font-semibold'>Page ${pageNum}</h2><p class='text-gray-700'>`;
                      const textItems = textContent.items.map((item) => item.str);
                      return pageDiv + textItems.join(" ") + "</p></div>";
                    });
                  })
                );
              }
              Promise.all(promises).then((pages) => {
                document.getElementById("htmlContent").innerHTML = pages.join("");
              });
            });
          };
          fileReader.readAsArrayBuffer(pdfFile);
        } else {
          alert("Please select a PDF file.");
        }
      }

      function downloadHTML() {
        const htmlContent = document.getElementById("htmlContent").innerHTML;
        const blob = new Blob([htmlContent], { type: "text/html" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "converted.html";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    
