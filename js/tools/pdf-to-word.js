/* Behaviour of the "pdf-to-word" tool (moved out of the HTML page). */
    const { Document, Packer, Paragraph, TextRun, HeadingLevel } = window.docx;

    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js';

    const pdfFileInput = document.getElementById('pdfFile');
    const fileInfo = document.getElementById('fileInfo');
    const convertedFileInfo = document.getElementById('convertedFileInfo');
    const loading = document.getElementById('loading');
    const loadingText = document.getElementById('loadingText');
    const selectFileButton = document.getElementById('selectFileButton');
    const errorDisplay = document.getElementById('error');
    const errorMessageSpan = document.getElementById('errorMessage');

    pdfFileInput.addEventListener('change', async (event) => {
      const file = event.target.files[0];
      if (!file) {
        fileInfo.innerText = "";
        convertedFileInfo.innerText = "";
        errorDisplay.classList.add('hidden');
        return;
      }

      // Reset UI elements
      fileInfo.innerText = `Selected File: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
      convertedFileInfo.innerText = "";
      loading.classList.remove('hidden');
      errorDisplay.classList.add('hidden');
      errorMessageSpan.innerText = "";
      selectFileButton.classList.add('btn-disabled'); // Disable button during conversion

      try {
        const reader = new FileReader();

        reader.onload = async () => {
          const pdfData = new Uint8Array(reader.result);
          const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;

          const docxElements = []; // Will store Paragraphs or other DOCX elements

          for (let i = 1; i <= pdf.numPages; i++) {
            loadingText.innerText = `Processing page ${i} of ${pdf.numPages}...`;
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();

            // Add a page break and a new section for each page (optional, but can sometimes help with layout)
            // docxElements.push(new Paragraph({ children: [new TextRun({ text: '' })], pageBreakBefore: true }));

            // Add a page heading
            docxElements.push(new Paragraph({
              children: [
                new TextRun({
                  text: `--- Page ${i} ---`,
                  bold: true,
                  font: "Arial",
                  size: 28, // Roughly 14pt
                  color: "#333333"
                })
              ],
              spacing: { after: 200, before: 300 }, // Space around page heading
              alignment: 'center',
              heading: HeadingLevel.HEADING_3 // Use a Word heading style
            }));

            let currentParagraphText = [];
            let lastItemY = -1;
            let lastItemX = -1;
            let lastFontSize = -1;

            for (const item of textContent.items) {
                const text = item.str;
                const itemY = item.transform[5]; // Y-coordinate (vertical position)
                const itemX = item.transform[4]; // X-coordinate (horizontal position)
                const itemWidth = item.width;
                const itemHeight = item.height; // Related to font size
                const itemFontName = item.fontName;

                // Simple heuristic for new lines/paragraphs:
                // If there's a significant vertical jump OR
                // if the current item is significantly to the left of the previous item AND it's not the first item
                // This tries to detect new lines/paragraphs more accurately.
                const verticalJumpThreshold = 1.5 * lastFontSize; // Based on average font height
                const horizontalResetThreshold = 10; // If X coordinate is much smaller than previous, assume new line

                if (lastItemY !== -1) {
                    if (itemY > lastItemY + verticalJumpThreshold || (itemX < lastItemX - horizontalResetThreshold && text.trim().length > 0)) {
                        // End current paragraph and start a new one
                        if (currentParagraphText.length > 0) {
                            docxElements.push(new Paragraph({
                                children: [
                                    new TextRun({
                                        text: currentParagraphText.join(' ').trim(), // Join parts of the same conceptual line
                                        font: "Arial", // You can try to infer font more accurately, but hard
                                        size: 22, // Default text size
                                        // You could try to apply bold/italic if pdf.js exposed it reliably,
                                        // but it's not directly in textContent.items
                                    })
                                ],
                                spacing: { after: 100 } // Small space between reconstructed paragraphs
                            }));
                            currentParagraphText = [];
                        }
                    } else if (itemY < lastItemY - verticalJumpThreshold) {
                         // This case indicates text going *up* on the page, like a column break.
                         // For simplicity, we'll treat it as a new paragraph for now.
                         if (currentParagraphText.length > 0) {
                            docxElements.push(new Paragraph({
                                children: [
                                    new TextRun({
                                        text: currentParagraphText.join(' ').trim(),
                                        font: "Arial",
                                        size: 22,
                                    })
                                ],
                                spacing: { after: 100 }
                            }));
                            currentParagraphText = [];
                        }
                    }
                }
                currentParagraphText.push(text);
                lastItemY = itemY;
                lastItemX = itemX;
                lastFontSize = itemHeight; // Use height as a proxy for font size
            }

            // Add any remaining text from the current page
            if (currentParagraphText.length > 0) {
              docxElements.push(new Paragraph({
                children: [
                  new TextRun({
                    text: currentParagraphText.join(' ').trim(),
                    font: "Arial",
                    size: 22
                  })
                ],
                spacing: { after: 100 }
              }));
            }

            // Add an empty paragraph with extra spacing to simulate page break visually
            docxElements.push(new Paragraph({
                children: [new TextRun({ text: '' })],
                spacing: { after: 500 } // More space to visually separate pages
            }));
          }

          const doc = new Document({
            sections: [{
              properties: {},
              children: docxElements
            }]
          });

          const blob = await Packer.toBlob(doc);
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = file.name.replace(/\.pdf$/i, "") + "_converted.docx";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);

          URL.revokeObjectURL(url); // Clean up

          convertedFileInfo.innerText = `Converted File Size: ${(blob.size / 1024).toFixed(2)} KB. Download started.`;
        };

        reader.onerror = (e) => {
            console.error("FileReader error:", e);
            errorMessageSpan.innerText = "Error reading the file. It might be corrupted or unreadable.";
            errorDisplay.classList.remove('hidden');
        };

        reader.readAsArrayBuffer(file);

      } catch (err) {
        console.error("Conversion error:", err);
        let userMessage = "An unexpected error occurred.";
        if (err.name === 'MissingPDFException' || err.name === 'InvalidPDFException') {
            userMessage = "The selected file is not a valid PDF or is corrupted.";
        } else if (err.message) {
            userMessage = `Details: ${err.message}`;
        }
        errorMessageSpan.innerText = userMessage;
        errorDisplay.classList.remove('hidden');
      } finally {
        loading.classList.add('hidden');
        selectFileButton.classList.remove('btn-disabled'); // Re-enable button
        pdfFileInput.value = ''; // Clear the input so same file can be selected again
      }
    });
  
