/* Behaviour of the "word-counter" tool (moved out of the HTML page). */
    const inputText = document.getElementById("inputText");
    const totalWords = document.getElementById("totalWords");
    const totalCharsWithSpaces = document.getElementById("totalCharsWithSpaces");
    const totalCharsWithoutSpaces = document.getElementById("totalCharsWithoutSpaces");
    const totalSentences = document.getElementById("totalSentences");
    const totalParagraphs = document.getElementById("totalParagraphs");
    const wordDensity = document.getElementById("wordDensity");
    const topWordDensity = document.getElementById("topWordDensity");

    inputText.addEventListener("input", updateCounts);

    function updateCounts() {
      const text = inputText.value;
      const words = text.trim().split(/\s+/);
      const charsWithSpaces = text.length;
      const charsWithoutSpaces = text.replace(/\s/g, "").length;
      const sentences = text.split(/[.!?]/).filter(sentence => sentence.trim() !== "").length;
      const paragraphs = text.split('\n\n').filter(paragraph => paragraph.trim() !== "").length;
      const averageWordsPerSentence = words.length / sentences;

      totalWords.textContent = words.length;
      totalCharsWithSpaces.textContent = charsWithSpaces;
      totalCharsWithoutSpaces.textContent = charsWithoutSpaces;
      totalSentences.textContent = sentences;
      totalParagraphs.textContent = paragraphs;
      wordDensity.textContent = averageWordsPerSentence.toFixed(2);

      const wordFrequency = calculateWordFrequency(words);
      const topWords = getTopWords(wordFrequency, 5);
      topWordDensity.textContent = topWords.map(word => `${word[0]} (${word[1]} times)`).join(', ');
    }

    function calculateWordFrequency(words) {
      const wordFrequency = {};
      for (const word of words) {
        if (word in wordFrequency) {
          wordFrequency[word]++;
        } else {
          wordFrequency[word] = 1;
        }
      }
      return wordFrequency;
    }

    function getTopWords(wordFrequency, count) {
      const sortedWords = Object.entries(wordFrequency).sort((a, b) => b[1] - a[1]);
      return sortedWords.slice(0, count);
    }
  
