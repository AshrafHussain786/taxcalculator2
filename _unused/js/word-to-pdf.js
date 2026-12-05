/* Behaviour of the "word-to-pdf" tool (moved out of the HTML page). */
    // --- Common Elements ---
    const conversionTypeSelect = document.getElementById('conversionType');
    const pdfToWordSection = document.getElementById('pdfToWordSection');
    const wordToPdfSection = document.getElementById('wordToPdfSection');

    // --- PDF to Word Elements ---
    const { Document, Packer, Paragraph, TextRun, HeadingLevel } = window.docx;
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js';

    const pdfFileInput = document.getElementById('pdfFile');
    const selectPdfFileButton = document.getElementById('selectPdfFileButton');
    const pdfToFileInfo = document.getElementById('pdfToFileInfo');
    const pdfToConvertedFileInfo = document.getElementById('pdfToConvertedFileInfo');
    const pdfToWordLoading = document.getElementById('pdfToWordLoading');
    const pdfToWordLoadingText = document.getElementById('pdfToWordLoadingText');
    const pdfToWordError = document.getElementById('pdfToWordError');
    const pdfToWordErrorMessage = document.getElementById('pdfToWordErrorMessage');

    // --- Word to PDF Elements ---
    const wordFileInput = document.getElementById('wordFile');
    const selectWordFileButton = document.getElementById('selectWordFileButton');
    const wordToFileInfo = document.getElementById('wordToFileInfo');
    const wordToConvertedFileInfo = document.getElementById('wordToConvertedFileInfo');
    const wordToPdfLoading = document.getElementById('wordToPdfLoading');
    const wordToPdfLoadingText = document.getElementById('wordToPdfLoadingText');
    const wordToPdfError = document.getElementById('wordToPdfError');
    const wordToPdfErrorMessage = document.getElementById('wordToPdfErrorMessage');

    // !!! IMPORTANT: Change this to your actual server endpoint for Word to PDF conversion !!!
    const SERVER_CONVERSION_ENDPOINT = '/convert-word-to-pdf';

    // --- Function to switch sections ---
    conversionTypeSelect.addEventListener('change', (event) => {
      const selectedType = event.target.value;
      if (selectedType === 'pdf-to-word') {
        pdfToWordSection.classList.remove('hidden');
        wordToPdfSection.classList.add('hidden');
      } else {
        pdfToWordSection.classList.add('hidden');
        wordToPdfSection.classList.remove('hidden');
      }
      // Clear messages when switching
      resetAllMessages();
    });

    function resetAllMessages() {
        pdfToFileInfo.innerText = "";
        pdfToConvertedFileInfo.innerText = "";
        pdfToWordLoading.classList.add('hidden');
        pdfToWordError.classList.add('hidden');
        pdfToWordErrorMessage.innerText = "";
        selectPdfFileButton.classList.remove('btn-disabled');
        pdfFileInput.value = '';

        wordToFileInfo.innerText = "";
        wordToConvertedFileInfo.innerText = "";
        wordToPdfLoading.classList.add('hidden');
        wordToPdfError.classList.add('hidden');
        wordToPdfErrorMessage.innerText = "";
        selectWordFileButton.classList.remove('btn-disabled');
        wordFileInput.value = '';
    }

    // --- PDF to Word Conversion Logic ---
    pdfFileInput.addEventListener('change', async (event) => {
      const file = event.target.files[0];
      if (!file) {
        resetPdfToWordMessages();
        return;
      }

      pdfToFileInfo.innerText = `Selected File: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
      resetPdfToWordMessages(true); // Clear previous output and show loading
      selectPdfFileButton.classList.add('btn-disabled');

      try {
        const reader = new FileReader();
        reader.onload = async () => {
          const pdfData = new Uint8Array(reader.result);
          const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;

          const docxElements = [];

          for (let i = 1; i <= pdf.numPages; i++) {
            pdfToWordLoadingText.innerText = `Processing page ${i} of ${pdf.numPages}...`;
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();

            // Add a page heading
            docxElements.push(new Paragraph({
              children: [
                new TextRun({
                  text: `--- Page ${i} ---`,
                  bold: true,
                  font: "Arial",
                  size: 28,
                  color: "#333333"
                })
              ],
              spacing: { after: 200, before: 300 },
              alignment: 'center',
              heading: HeadingLevel.HEADING_3
            }));

            let currentParagraphText = [];
            let lastItemY = -1;
            let lastItemX = -1;
            let lastFontSize = -1; // Use this to approximate line height

            for (const item of textContent.items) {
                const text = item.str;
                const itemY = item.transform[5];
                const itemX = item.transform[4];
                const itemHeight = item.height; // Proxy for font size

                const verticalJumpThreshold = lastFontSize > 0 ? (1.5 * lastFontSize) : 12; // Adjusted based on context
                const horizontalResetThreshold = 10;

                if (lastItemY !== -1) {
                    if (itemY > lastItemY + verticalJumpThreshold || (itemX < lastItemX - horizontalResetThreshold && text.trim().length > 0)) {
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
                    } else if (itemY < lastItemY - verticalJumpThreshold) {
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
                lastFontSize = itemHeight;
            }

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
             docxElements.push(new Paragraph({
                children: [new TextRun({ text: '' })],
                spacing: { after: 500 }
            }));
          }

          const doc = new Document({ sections: [{ properties: {}, children: docxElements }] });
          const blob = await Packer.toBlob(doc);
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = file.name.replace(/\.pdf$/i, "") + "_converted.docx";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          pdfToConvertedFileInfo.innerText = `Converted File Size: ${(blob.size / 1024).toFixed(2)} KB. Download started.`;
        };

        reader.onerror = (e) => {
            console.error("FileReader error:", e);
            pdfToWordErrorMessage.innerText = "Error reading the file. It might be corrupted or unreadable.";
            pdfToWordError.classList.remove('hidden');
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
        pdfToWordErrorMessage.innerText = userMessage;
        pdfToWordError.classList.remove('hidden');
      } finally {
        pdfToWordLoading.classList.add('hidden');
        selectPdfFileButton.classList.remove('btn-disabled');
        pdfFileInput.value = '';
      }
    });

    function resetPdfToWordMessages(showLoading = false) {
        pdfToFileInfo.innerText = "";
        pdfToConvertedFileInfo.innerText = "";
        pdfToWordLoading.classList.add('hidden');
        pdfToWordError.classList.add('hidden');
        pdfToWordErrorMessage.innerText = "";
        if (showLoading) {
            pdfToWordLoading.classList.remove('hidden');
            pdfToWordLoadingText.innerText = 'Processing PDF...';
        }
    }

    // --- Word to PDF Conversion Logic ---
    wordFileInput.addEventListener('change', async (event) => {
      const file = event.target.files[0];
      if (!file) {
        resetWordToPdfMessages();
        return;
      }

      wordToFileInfo.innerText = `Selected File: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
      resetWordToPdfMessages(true); // Clear previous output and show loading
      selectWordFileButton.classList.add('btn-disabled');

      try {
        const formData = new FormData();
        formData.append('wordFile', file); // 'wordFile' is the name your server will expect

        wordToPdfLoadingText.innerText = 'Uploading file...';

        const response = await fetch(SERVER_CONVERSION_ENDPOINT, {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Unknown server error.' }));
          throw new Error(`Server error: ${response.status} - ${errorData.message || response.statusText}`);
        }

        wordToPdfLoadingText.innerText = 'Conversion complete. Preparing download...';

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = file.name.replace(/\.docx$/i, "") + "_converted.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        URL.revokeObjectURL(url);

        wordToConvertedFileInfo.innerText = `Converted File Size: ${(blob.size / 1024).toFixed(2)} KB. Download started.`;

      } catch (err) {
        console.error("Conversion error:", err);
        let userMessage = "Failed to convert file. Please check your network connection or ensure your server is running.";
        if (err.message) {
            userMessage = err.message;
        }
        wordToPdfErrorMessage.innerText = userMessage;
        wordToPdfError.classList.remove('hidden');
      } finally {
        wordToPdfLoading.classList.add('hidden');
        selectWordFileButton.classList.remove('btn-disabled');
        wordFileInput.value = '';
      }
    });

    function resetWordToPdfMessages(showLoading = false) {
        wordToFileInfo.innerText = "";
        wordToConvertedFileInfo.innerText = "";
        wordToPdfLoading.classList.add('hidden');
        wordToPdfError.classList.add('hidden');
        wordToPdfErrorMessage.innerText = "";
        if (showLoading) {
            wordToPdfLoading.classList.remove('hidden');
            wordToPdfLoadingText.innerText = 'Uploading and Converting...';
        }
    }

    // Initialize: Show PDF to Word by default
    document.addEventListener('DOMContentLoaded', () => {
        conversionTypeSelect.value = 'pdf-to-word';
        pdfToWordSection.classList.remove('hidden');
        wordToPdfSection.classList.add('hidden');
    });

  
