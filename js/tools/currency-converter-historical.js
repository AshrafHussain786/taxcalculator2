/* Currency Converter (Particular Date)
   The original file shipped an unused ES-module function and left this working code commented out,
   so the page failed to run. This is the working version; the API key comes from js/config.js. */
const API_KEY = (window.SITE_CONFIG || {}).apilayerKey;
const API_BASE_URL = 'https://api.apilayer.com/exchangerates_data';

const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amount = document.getElementById('amount');
const conversionDate = document.getElementById('conversion-date');
const convertButton = document.getElementById('convert-button');
const result = document.getElementById('result');

// List of commonly used currency codes
const currencyCodes = ["USD", "EUR", "GBP", "PKR", "INR", "AUD", "CAD", "CNY", "JPY", "SAR", "AED", "TRY", "CHF"];

// Populate dropdowns with currency options
function populateCurrencyDropdowns() {
    currencyCodes.forEach(code => {
        fromCurrency.appendChild(new Option(code, code));
        toCurrency.appendChild(new Option(code, code));
    });
    fromCurrency.value = 'PKR';
    toCurrency.value = 'USD';
    conversionDate.value = new Date().toISOString().split('T')[0];   // today by default
}

// Handle conversion logic
async function convertCurrency() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amountValue = parseFloat(amount.value);
    const date = conversionDate.value;

    if (!date) { result.textContent = 'Please select a conversion date.'; return; }
    if (isNaN(amountValue) || amountValue <= 0) { result.textContent = 'Please enter a valid amount.'; return; }

    const endpoint = `${API_BASE_URL}/${date}?base=${from}&symbols=${to}`;
    try {
        const res = await fetch(endpoint, { method: 'GET', headers: { 'apikey': API_KEY } });
        const data = await res.json();
        if (!data.success) {
            result.innerHTML = `<span style="color:red;">API Error: ${data.error?.info || 'Unknown error'}</span>`;
            return;
        }
        const rate = data.rates[to];
        const converted = (amountValue * rate).toFixed(2);
        result.innerHTML = `
            <strong>${amountValue} ${from} = ${converted} ${to}</strong><br>
            <small>Conversion Date: ${data.date}</small>
        `;
    } catch (error) {
        console.error('Error:', error);
        result.textContent = 'Conversion failed. Please check your API key and internet connection.';
    }
}

document.addEventListener('DOMContentLoaded', populateCurrencyDropdowns);
convertButton.addEventListener('click', convertCurrency);
