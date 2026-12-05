/* Currency Converter (Today) — moved from the original utility-tools plugin. API key is read from js/config.js */
// Replace this with your actual API key from exchangerate-api.com or another provider
const API_KEY = (window.SITE_CONFIG || {}).exchangeRateApiKey;   // set in js/config.js 
const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/PKR`;

const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amount = document.getElementById('amount');
const convertButton = document.getElementById('convert-button');
const result = document.getElementById('result');

// Fetch currency options and populate dropdowns
async function loadCurrencies() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const currencies = Object.keys(data.conversion_rates);

        currencies.forEach(currency => {
            const option1 = document.createElement('option');
            option1.value = currency;
            option1.textContent = currency;

            const option2 = option1.cloneNode(true);

            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);
        });

        // Set default selections
        fromCurrency.value = 'PKR';
        toCurrency.value = 'USD';
    } catch (error) {
        console.error('Error loading currencies:', error);
        result.textContent = 'Failed to load currency list.';
    }
}

// Handle currency conversion
async function convertCurrency() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amountValue = parseFloat(amount.value);

    if (isNaN(amountValue) || amountValue <= 0) {
        result.textContent = 'Please enter a valid amount.';
        return;
    }

    try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/PKR`);
        const data = await response.json();

        const rate = data.conversion_rates[to];
		const conversionDate = data.time_last_update_utc; // Example: "Thu, 22 May 2025 00:00:01 +0000"
        const convertedAmount = (amountValue * rate).toFixed(2);

        result.innerHTML = `
            <strong>${amountValue} ${from} = ${convertedAmount} ${to}</strong><br>
            <strong>Exchange rate date: ${conversionDate}</strong>
        `;
    } catch (error) {
        console.error('Conversion error:', error);
        result.textContent = 'Conversion failed. Please try again.';
    }
}

convertButton.addEventListener('click', convertCurrency);
document.addEventListener('DOMContentLoaded', loadCurrencies);

// Load currencies on page load
document.addEventListener('DOMContentLoaded', loadCurrencies);
