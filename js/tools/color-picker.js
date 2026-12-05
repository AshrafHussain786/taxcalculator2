/* Behaviour of the "color-picker" tool (moved out of the HTML page). */
    const colorInput = document.getElementById("colorInput");
    const hexValue = document.getElementById("hexValue");
    const rgbValue = document.getElementById("rgbValue");

    colorInput.addEventListener("input", () => {
      const hex = colorInput.value;
      hexValue.textContent = `HEX: ${hex}`;

      const r = parseInt(hex.substr(1, 2), 16);
      const g = parseInt(hex.substr(3, 2), 16);
      const b = parseInt(hex.substr(5, 2), 16);
      rgbValue.textContent = `RGB: rgb(${r}, ${g}, ${b})`;
    });

    colorInput.dispatchEvent(new Event('input'));
  
