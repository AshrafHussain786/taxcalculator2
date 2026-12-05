/* Behaviour of the "unit-converter" tool (moved out of the HTML page). */
    const units = {
      length: {
        meter: 1,
        kilometer: 0.001,
        centimeter: 100,
        millimeter: 1000,
        mile: 0.000621371,
        yard: 1.09361,
        foot: 3.28084,
        inch: 39.3701
      },
      weight: {
        kilogram: 1,
        gram: 1000,
        milligram: 1e+6,
        ton: 0.001,
        pound: 2.20462,
        ounce: 35.274
      },
      temperature: {
        celsius: 'celsius',
        fahrenheit: 'fahrenheit',
        kelvin: 'kelvin'
      }
    };

    const categorySelect = document.getElementById('category');
    const fromUnitSelect = document.getElementById('fromUnit');
    const toUnitSelect = document.getElementById('toUnit');

    function populateUnits() {
      const category = categorySelect.value;
      const unitOptions = Object.keys(units[category]);

      fromUnitSelect.innerHTML = '';
      toUnitSelect.innerHTML = '';

      unitOptions.forEach(unit => {
        const option1 = document.createElement('option');
        option1.value = unit;
        option1.text = unit.charAt(0).toUpperCase() + unit.slice(1);
        fromUnitSelect.add(option1);

        const option2 = document.createElement('option');
        option2.value = unit;
        option2.text = unit.charAt(0).toUpperCase() + unit.slice(1);
        toUnitSelect.add(option2);
      });
    }

    categorySelect.addEventListener('change', populateUnits);
    window.onload = populateUnits;

    function convert() {
      const category = categorySelect.value;
      const fromUnit = fromUnitSelect.value;
      const toUnit = toUnitSelect.value;
      const inputValue = parseFloat(document.getElementById('inputValue').value);
      const resultDiv = document.getElementById('result');

      if (isNaN(inputValue)) {
        resultDiv.innerText = 'Please enter a valid number.';
        return;
      }

      let result;

      if (category === 'temperature') {
        result = convertTemperature(inputValue, fromUnit, toUnit);
      } else {
        const baseValue = inputValue / units[category][fromUnit];
        result = baseValue * units[category][toUnit];
      }

      resultDiv.innerText = `${inputValue} ${fromUnit} = ${result} ${toUnit}`;
    }

    function convertTemperature(value, from, to) {
      let tempInCelsius;

      // Convert from source to Celsius
      if (from === 'celsius') {
        tempInCelsius = value;
      } else if (from === 'fahrenheit') {
        tempInCelsius = (value - 32) * 5/9;
      } else if (from === 'kelvin') {
        tempInCelsius = value - 273.15;
      }

      // Convert from Celsius to target
      if (to === 'celsius') {
        return tempInCelsius;
      } else if (to === 'fahrenheit') {
        return (tempInCelsius * 9/5) + 32;
      } else if (to === 'kelvin') {
        return tempInCelsius + 273.15;
      }
    }
  
