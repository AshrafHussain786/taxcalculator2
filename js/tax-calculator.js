/* Tax Calculator page — carried over unchanged from the original income-tax-calculator plugin (plain JS, no dependencies). */
document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('itc-form');
    var submitBtn = document.getElementById('itc-submit-btn');

    function formatNearestRupee(value) {
        return Math.round(value).toLocaleString('en-US', { maximumFractionDigits: 0 });
    }

    if (form) {
        // Reset button state back to default blue when inputs are modified
        ['itc-year', 'itc-type', 'itc-annual-income'].forEach(function(id) {
            var el = document.getElementById(id);
            if (el && submitBtn) {
                el.addEventListener('input', function() {
                    submitBtn.classList.remove('itc-btn-calculated');
                    submitBtn.innerText = 'Calculate Tax';
                });
                el.addEventListener('change', function() {
                    submitBtn.classList.remove('itc-btn-calculated');
                    submitBtn.innerText = 'Calculate Tax';
                });
            }
        });

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var year = document.getElementById('itc-year').value;
            var type = document.getElementById('itc-type').value;
            var annualIncome = Math.round(parseFloat(document.getElementById('itc-annual-income').value) || 0);
            var annualTax = 0;
            var isDebtConvertedToBusiness = false;
            var slabRows = [];

            // 1. PROFIT ON DEBT (Year-wise FTR rates up to 5M; > 5M treated as Business Income across all years)
            if (type === 'profit_debt') {
                if (annualIncome > 5000000) {
                    type = 'business';
                    isDebtConvertedToBusiness = true;
                } else {
                    var debtRate = 0.15;
                    var debtRateLabel = '15% Flat Rate (FTR)';
                    if (year === '2026' || year === '2027') {
                        debtRate = 0.20;
                        debtRateLabel = '20% Flat Rate (FTR)';
                    } else if (year === '2021') {
                        debtRate = 0.10;
                        debtRateLabel = '10% Flat Rate (FTR)';
                    }
                    annualTax = annualIncome * debtRate;
                    slabRows.push({
                        range: 'Up to PKR 5,000,000 (Final Tax Regime)',
                        rate: debtRateLabel,
                        tax: annualTax
                    });
                }
            }

            // 2. SALARIED INCOME (Year-wise slabs 2021 to 2027)
            if (type === 'salary') {
                if (year === '2027') {
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.01;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '1% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 2200000) {
                        var excessTax = (annualIncome - 1200000) * 0.11;
                        annualTax = 6000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 6000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '11% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3200000) {
                        var excessTax = (annualIncome - 2200000) * 0.20;
                        annualTax = 116000 + excessTax;
                        slabRows.push({ range: '0 - 2,200,000', rate: 'Fixed Base Tax', tax: 116000 });
                        slabRows.push({ range: '2,200,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 2.2M', tax: excessTax });
                    } else if (annualIncome <= 4100000) {
                        var excessTax = (annualIncome - 3200000) * 0.25;
                        annualTax = 316000 + excessTax;
                        slabRows.push({ range: '0 - 3,200,000', rate: 'Fixed Base Tax', tax: 316000 });
                        slabRows.push({ range: '3,200,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 3.2M', tax: excessTax });
                    } else if (annualIncome <= 5600000) {
                        var excessTax = (annualIncome - 4100000) * 0.29;
                        annualTax = 541000 + excessTax;
                        slabRows.push({ range: '0 - 4,100,000', rate: 'Fixed Base Tax', tax: 541000 });
                        slabRows.push({ range: '4,100,001 - ' + formatNearestRupee(annualIncome), rate: '29% of amount exceeding 4.1M', tax: excessTax });
                    } else if (annualIncome <= 7000000) {
                        var excessTax = (annualIncome - 5600000) * 0.32;
                        annualTax = 976000 + excessTax;
                        slabRows.push({ range: '0 - 5,600,000', rate: 'Fixed Base Tax', tax: 976000 });
                        slabRows.push({ range: '5,600,001 - ' + formatNearestRupee(annualIncome), rate: '32% of amount exceeding 5.6M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 7000000) * 0.35;
                        annualTax = 1424000 + excessTax;
                        slabRows.push({ range: '0 - 7,000,000', rate: 'Fixed Base Tax', tax: 1424000 });
                        slabRows.push({ range: '7,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 7M', tax: excessTax });
                    }
                } else if (year === '2026') {
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.01;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '1% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 2200000) {
                        var excessTax = (annualIncome - 1200000) * 0.11;
                        annualTax = 6000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 6000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '11% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3200000) {
                        var excessTax = (annualIncome - 2200000) * 0.23;
                        annualTax = 116000 + excessTax;
                        slabRows.push({ range: '0 - 2,200,000', rate: 'Fixed Base Tax', tax: 116000 });
                        slabRows.push({ range: '2,200,001 - ' + formatNearestRupee(annualIncome), rate: '23% of amount exceeding 2.2M', tax: excessTax });
                    } else if (annualIncome <= 4100000) {
                        var excessTax = (annualIncome - 3200000) * 0.30;
                        annualTax = 346000 + excessTax;
                        slabRows.push({ range: '0 - 3,200,000', rate: 'Fixed Base Tax', tax: 346000 });
                        slabRows.push({ range: '3,200,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 3.2M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 4100000) * 0.35;
                        annualTax = 616000 + excessTax;
                        slabRows.push({ range: '0 - 4,100,000', rate: 'Fixed Base Tax', tax: 616000 });
                        slabRows.push({ range: '4,100,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 4.1M', tax: excessTax });
                    }
                } else if (year === '2025') {
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.05;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '5% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 2200000) {
                        var excessTax = (annualIncome - 1200000) * 0.15;
                        annualTax = 30000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 30000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '15% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3200000) {
                        var excessTax = (annualIncome - 2200000) * 0.25;
                        annualTax = 180000 + excessTax;
                        slabRows.push({ range: '0 - 2,200,000', rate: 'Fixed Base Tax', tax: 180000 });
                        slabRows.push({ range: '2,200,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 2.2M', tax: excessTax });
                    } else if (annualIncome <= 4100000) {
                        var excessTax = (annualIncome - 3200000) * 0.30;
                        annualTax = 430000 + excessTax;
                        slabRows.push({ range: '0 - 3,200,000', rate: 'Fixed Base Tax', tax: 430000 });
                        slabRows.push({ range: '3,200,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 3.2M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 4100000) * 0.35;
                        annualTax = 700000 + excessTax;
                        slabRows.push({ range: '0 - 4,100,000', rate: 'Fixed Base Tax', tax: 700000 });
                        slabRows.push({ range: '4,100,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 4.1M', tax: excessTax });
                    }
                } else if (year === '2024') {
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.025;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '2.5% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 2400000) {
                        var excessTax = (annualIncome - 1200000) * 0.125;
                        annualTax = 15000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 15000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '12.5% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3600000) {
                        var excessTax = (annualIncome - 2400000) * 0.225;
                        annualTax = 165000 + excessTax;
                        slabRows.push({ range: '0 - 2,400,000', rate: 'Fixed Base Tax', tax: 165000 });
                        slabRows.push({ range: '2,400,001 - ' + formatNearestRupee(annualIncome), rate: '22.5% of amount exceeding 2.4M', tax: excessTax });
                    } else if (annualIncome <= 6000000) {
                        var excessTax = (annualIncome - 3600000) * 0.275;
                        annualTax = 435000 + excessTax;
                        slabRows.push({ range: '0 - 3,600,000', rate: 'Fixed Base Tax', tax: 435000 });
                        slabRows.push({ range: '3,600,001 - ' + formatNearestRupee(annualIncome), rate: '27.5% of amount exceeding 3.6M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 6000000) * 0.35;
                        annualTax = 1095000 + excessTax;
                        slabRows.push({ range: '0 - 6,000,000', rate: 'Fixed Base Tax', tax: 1095000 });
                        slabRows.push({ range: '6,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 6M', tax: excessTax });
                    }
                } else if (year === '2023') {
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.025;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '2.5% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 2400000) {
                        var excessTax = (annualIncome - 1200000) * 0.125;
                        annualTax = 15000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 15000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '12.5% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3600000) {
                        var excessTax = (annualIncome - 2400000) * 0.20;
                        annualTax = 165000 + excessTax;
                        slabRows.push({ range: '0 - 2,400,000', rate: 'Fixed Base Tax', tax: 165000 });
                        slabRows.push({ range: '2,400,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 2.4M', tax: excessTax });
                    } else if (annualIncome <= 6000000) {
                        var excessTax = (annualIncome - 3600000) * 0.25;
                        annualTax = 405000 + excessTax;
                        slabRows.push({ range: '0 - 3,600,000', rate: 'Fixed Base Tax', tax: 405000 });
                        slabRows.push({ range: '3,600,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 3.6M', tax: excessTax });
                    } else if (annualIncome <= 12000000) {
                        var excessTax = (annualIncome - 6000000) * 0.325;
                        annualTax = 1005000 + excessTax;
                        slabRows.push({ range: '0 - 6,000,000', rate: 'Fixed Base Tax', tax: 1005000 });
                        slabRows.push({ range: '6,000,001 - ' + formatNearestRupee(annualIncome), rate: '32.5% of amount exceeding 6M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 12000000) * 0.35;
                        annualTax = 2955000 + excessTax;
                        slabRows.push({ range: '0 - 12,000,000', rate: 'Fixed Base Tax', tax: 2955000 });
                        slabRows.push({ range: '12,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 12M', tax: excessTax });
                    }
                } else { // TY 2021 & 2022
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.05;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '5% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 1800000) {
                        var excessTax = (annualIncome - 1200000) * 0.10;
                        annualTax = 30000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 30000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '10% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 2500000) {
                        var excessTax = (annualIncome - 1800000) * 0.15;
                        annualTax = 90000 + excessTax;
                        slabRows.push({ range: '0 - 1,800,000', rate: 'Fixed Base Tax', tax: 90000 });
                        slabRows.push({ range: '1,800,001 - ' + formatNearestRupee(annualIncome), rate: '15% of amount exceeding 1.8M', tax: excessTax });
                    } else if (annualIncome <= 3500000) {
                        var excessTax = (annualIncome - 2500000) * 0.175;
                        annualTax = 195000 + excessTax;
                        slabRows.push({ range: '0 - 2,500,000', rate: 'Fixed Base Tax', tax: 195000 });
                        slabRows.push({ range: '2,500,001 - ' + formatNearestRupee(annualIncome), rate: '17.5% of amount exceeding 2.5M', tax: excessTax });
                    } else if (annualIncome <= 5000000) {
                        var excessTax = (annualIncome - 3500000) * 0.20;
                        annualTax = 370000 + excessTax;
                        slabRows.push({ range: '0 - 3,500,000', rate: 'Fixed Base Tax', tax: 370000 });
                        slabRows.push({ range: '3,500,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 3.5M', tax: excessTax });
                    } else if (annualIncome <= 8000000) {
                        var excessTax = (annualIncome - 5000000) * 0.225;
                        annualTax = 670000 + excessTax;
                        slabRows.push({ range: '0 - 5,000,000', rate: 'Fixed Base Tax', tax: 670000 });
                        slabRows.push({ range: '5,000,001 - ' + formatNearestRupee(annualIncome), rate: '22.5% of amount exceeding 5M', tax: excessTax });
                    } else if (annualIncome <= 12000000) {
                        var excessTax = (annualIncome - 8000000) * 0.25;
                        annualTax = 1345000 + excessTax;
                        slabRows.push({ range: '0 - 8,000,000', rate: 'Fixed Base Tax', tax: 1345000 });
                        slabRows.push({ range: '8,000,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 8M', tax: excessTax });
                    } else if (annualIncome <= 30000000) {
                        var excessTax = (annualIncome - 12000000) * 0.275;
                        annualTax = 2345000 + excessTax;
                        slabRows.push({ range: '0 - 12,000,000', rate: 'Fixed Base Tax', tax: 2345000 });
                        slabRows.push({ range: '12,000,001 - ' + formatNearestRupee(annualIncome), rate: '27.5% of amount exceeding 12M', tax: excessTax });
                    } else if (annualIncome <= 50000000) {
                        var excessTax = (annualIncome - 30000000) * 0.30;
                        annualTax = 7295000 + excessTax;
                        slabRows.push({ range: '0 - 30,000,000', rate: 'Fixed Base Tax', tax: 7295000 });
                        slabRows.push({ range: '30,000,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 30M', tax: excessTax });
                    } else if (annualIncome <= 75000000) {
                        var excessTax = (annualIncome - 50000000) * 0.325;
                        annualTax = 13295000 + excessTax;
                        slabRows.push({ range: '0 - 50,000,000', rate: 'Fixed Base Tax', tax: 13295000 });
                        slabRows.push({ range: '50,000,001 - ' + formatNearestRupee(annualIncome), rate: '32.5% of amount exceeding 50M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 75000000) * 0.35;
                        annualTax = 21420000 + excessTax;
                        slabRows.push({ range: '0 - 75,000,000', rate: 'Fixed Base Tax', tax: 21420000 });
                        slabRows.push({ range: '75,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 75M', tax: excessTax });
                    }
                }
            }

            // 3. BUSINESS / NON-SALARIED INCOME (Year-wise slabs 2021 to 2027)
            else if (type === 'business') {
                if (year === '2025' || year === '2026' || year === '2027') {
                    // Finance Act 2024 onwards (TY 2025, 2026, 2027 Non-Salaried Individuals / AOPs)
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 1200000) {
                        var tax = (annualIncome - 600000) * 0.15;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '15% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 1600000) {
                        var excessTax = (annualIncome - 1200000) * 0.20;
                        annualTax = 90000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 90000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3200000) {
                        var excessTax = (annualIncome - 1600000) * 0.30;
                        annualTax = 170000 + excessTax;
                        slabRows.push({ range: '0 - 1,600,000', rate: 'Fixed Base Tax', tax: 170000 });
                        slabRows.push({ range: '1,600,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 1.6M', tax: excessTax });
                    } else if (annualIncome <= 5600000) {
                        var excessTax = (annualIncome - 3200000) * 0.40;
                        annualTax = 650000 + excessTax;
                        slabRows.push({ range: '0 - 3,200,000', rate: 'Fixed Base Tax', tax: 650000 });
                        slabRows.push({ range: '3,200,001 - ' + formatNearestRupee(annualIncome), rate: '40% of amount exceeding 3.2M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 5600000) * 0.45;
                        annualTax = 1610000 + excessTax;
                        slabRows.push({ range: '0 - 5,600,000', rate: 'Fixed Base Tax', tax: 1610000 });
                        slabRows.push({ range: '5,600,001 - ' + formatNearestRupee(annualIncome), rate: '45% of amount exceeding 5.6M', tax: excessTax });
                    }
                } else if (year === '2024') {
                    // Finance Act 2023 (TY 2024 Non-Salaried Slabs)
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 800000) {
                        var tax = (annualIncome - 600000) * 0.075;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '7.5% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 1200000) {
                        var excessTax = (annualIncome - 800000) * 0.15;
                        annualTax = 15000 + excessTax;
                        slabRows.push({ range: '0 - 800,000', rate: 'Fixed Base Tax', tax: 15000 });
                        slabRows.push({ range: '800,001 - ' + formatNearestRupee(annualIncome), rate: '15% of amount exceeding 800k', tax: excessTax });
                    } else if (annualIncome <= 2400000) {
                        var excessTax = (annualIncome - 1200000) * 0.20;
                        annualTax = 75000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 75000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3000000) {
                        var excessTax = (annualIncome - 2400000) * 0.25;
                        annualTax = 315000 + excessTax;
                        slabRows.push({ range: '0 - 2,400,000', rate: 'Fixed Base Tax', tax: 315000 });
                        slabRows.push({ range: '2,400,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 2.4M', tax: excessTax });
                    } else if (annualIncome <= 4000000) {
                        var excessTax = (annualIncome - 3000000) * 0.30;
                        annualTax = 465000 + excessTax;
                        slabRows.push({ range: '0 - 3,000,000', rate: 'Fixed Base Tax', tax: 465000 });
                        slabRows.push({ range: '3,000,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 3M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 4000000) * 0.35;
                        annualTax = 765000 + excessTax;
                        slabRows.push({ range: '0 - 4,000,000', rate: 'Fixed Base Tax', tax: 765000 });
                        slabRows.push({ range: '4,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 4M', tax: excessTax });
                    }
                } else if (year === '2023') {
                    // Finance Act 2022 (TY 2023 Non-Salaried Slabs)
                    if (annualIncome <= 600000) {
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 800000) {
                        var tax = (annualIncome - 600000) * 0.05;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 600,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '5% of amount exceeding 600k', tax: tax });
                    } else if (annualIncome <= 1200000) {
                        var excessTax = (annualIncome - 800000) * 0.125;
                        annualTax = 10000 + excessTax;
                        slabRows.push({ range: '0 - 800,000', rate: 'Fixed Base Tax', tax: 10000 });
                        slabRows.push({ range: '800,001 - ' + formatNearestRupee(annualIncome), rate: '12.5% of amount exceeding 800k', tax: excessTax });
                    } else if (annualIncome <= 2400000) {
                        var excessTax = (annualIncome - 1200000) * 0.175;
                        annualTax = 60000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 60000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '17.5% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3000000) {
                        var excessTax = (annualIncome - 2400000) * 0.225;
                        annualTax = 270000 + excessTax;
                        slabRows.push({ range: '0 - 2,400,000', rate: 'Fixed Base Tax', tax: 270000 });
                        slabRows.push({ range: '2,400,001 - ' + formatNearestRupee(annualIncome), rate: '22.5% of amount exceeding 2.4M', tax: excessTax });
                    } else if (annualIncome <= 4000000) {
                        var excessTax = (annualIncome - 3000000) * 0.275;
                        annualTax = 405000 + excessTax;
                        slabRows.push({ range: '0 - 3,000,000', rate: 'Fixed Base Tax', tax: 405000 });
                        slabRows.push({ range: '3,000,001 - ' + formatNearestRupee(annualIncome), rate: '27.5% of amount exceeding 3M', tax: excessTax });
                    } else if (annualIncome <= 6000000) {
                        var excessTax = (annualIncome - 4000000) * 0.325;
                        annualTax = 680000 + excessTax;
                        slabRows.push({ range: '0 - 4,000,000', rate: 'Fixed Base Tax', tax: 680000 });
                        slabRows.push({ range: '4,000,001 - ' + formatNearestRupee(annualIncome), rate: '32.5% of amount exceeding 4M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 6000000) * 0.35;
                        annualTax = 1330000 + excessTax;
                        slabRows.push({ range: '0 - 6,000,000', rate: 'Fixed Base Tax', tax: 1330000 });
                        slabRows.push({ range: '6,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 6M', tax: excessTax });
                    }
                } else { // TY 2021 & 2022 Non-Salaried Slabs
                    if (annualIncome <= 400000) {
                        slabRows.push({ range: '0 - 400,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 600000) {
                        var tax = (annualIncome - 400000) * 0.05;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 400,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '400,001 - ' + formatNearestRupee(annualIncome), rate: '5% of amount exceeding 400k', tax: tax });
                    } else if (annualIncome <= 1200000) {
                        var excessTax = (annualIncome - 600000) * 0.10;
                        annualTax = 10000 + excessTax;
                        slabRows.push({ range: '0 - 600,000', rate: 'Fixed Base Tax', tax: 10000 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '10% of amount exceeding 600k', tax: excessTax });
                    } else if (annualIncome <= 2400000) {
                        var excessTax = (annualIncome - 1200000) * 0.15;
                        annualTax = 70000 + excessTax;
                        slabRows.push({ range: '0 - 1,200,000', rate: 'Fixed Base Tax', tax: 70000 });
                        slabRows.push({ range: '1,200,001 - ' + formatNearestRupee(annualIncome), rate: '15% of amount exceeding 1.2M', tax: excessTax });
                    } else if (annualIncome <= 3000000) {
                        var excessTax = (annualIncome - 2400000) * 0.20;
                        annualTax = 250000 + excessTax;
                        slabRows.push({ range: '0 - 2,400,000', rate: 'Fixed Base Tax', tax: 250000 });
                        slabRows.push({ range: '2,400,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 2.4M', tax: excessTax });
                    } else if (annualIncome <= 4000000) {
                        var excessTax = (annualIncome - 3000000) * 0.25;
                        annualTax = 370000 + excessTax;
                        slabRows.push({ range: '0 - 3,000,000', rate: 'Fixed Base Tax', tax: 370000 });
                        slabRows.push({ range: '3,000,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 3M', tax: excessTax });
                    } else if (annualIncome <= 6000000) {
                        var excessTax = (annualIncome - 4000000) * 0.30;
                        annualTax = 620000 + excessTax;
                        slabRows.push({ range: '0 - 4,000,000', rate: 'Fixed Base Tax', tax: 620000 });
                        slabRows.push({ range: '4,000,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 4M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 6000000) * 0.35;
                        annualTax = 1220000 + excessTax;
                        slabRows.push({ range: '0 - 6,000,000', rate: 'Fixed Base Tax', tax: 1220000 });
                        slabRows.push({ range: '6,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 6M', tax: excessTax });
                    }
                }
            }

            // 4. RENTAL INCOME / PROPERTY INCOME (Year-wise Section 15 / 15A slabs 2021 to 2027)
            else if (type === 'rent') {
                if (year === '2022' || year === '2023' || year === '2024' || year === '2025' || year === '2026' || year === '2027') {
                    // Separate Block of Income (Section 15(6) introduced via Finance Act 2021 for Individuals/AOPs)
                    if (annualIncome <= 300000) {
                        slabRows.push({ range: '0 - 300,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 600000) {
                        var tax = (annualIncome - 300000) * 0.05;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 300,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '300,001 - ' + formatNearestRupee(annualIncome), rate: '5% of amount exceeding 300k', tax: tax });
                    } else if (annualIncome <= 2000000) {
                        var excessTax = (annualIncome - 600000) * 0.10;
                        annualTax = 15000 + excessTax;
                        slabRows.push({ range: '0 - 600,000', rate: 'Fixed Base Tax', tax: 15000 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '10% of amount exceeding 600k', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 2000000) * 0.25;
                        annualTax = 155000 + excessTax;
                        slabRows.push({ range: '0 - 2,000,000', rate: 'Fixed Base Tax', tax: 155000 });
                        slabRows.push({ range: '2,000,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 2M', tax: excessTax });
                    }
                } else { // TY 2021 Rental Income Slabs (Gross Rent Separate Block prior to Finance Act 2021)
                    if (annualIncome <= 200000) {
                        slabRows.push({ range: '0 - 200,000', rate: '0%', tax: 0 });
                    } else if (annualIncome <= 600000) {
                        var tax = (annualIncome - 200000) * 0.05;
                        annualTax = tax;
                        slabRows.push({ range: '0 - 200,000', rate: '0%', tax: 0 });
                        slabRows.push({ range: '200,001 - ' + formatNearestRupee(annualIncome), rate: '5% of amount exceeding 200k', tax: tax });
                    } else if (annualIncome <= 1000000) {
                        var excessTax = (annualIncome - 600000) * 0.10;
                        annualTax = 20000 + excessTax;
                        slabRows.push({ range: '0 - 600,000', rate: 'Fixed Base Tax', tax: 20000 });
                        slabRows.push({ range: '600,001 - ' + formatNearestRupee(annualIncome), rate: '10% of amount exceeding 600k', tax: excessTax });
                    } else if (annualIncome <= 2000000) {
                        var excessTax = (annualIncome - 1000000) * 0.15;
                        annualTax = 60000 + excessTax;
                        slabRows.push({ range: '0 - 1,000,000', rate: 'Fixed Base Tax', tax: 60000 });
                        slabRows.push({ range: '1,000,001 - ' + formatNearestRupee(annualIncome), rate: '15% of amount exceeding 1M', tax: excessTax });
                    } else if (annualIncome <= 4000000) {
                        var excessTax = (annualIncome - 2000000) * 0.20;
                        annualTax = 210000 + excessTax;
                        slabRows.push({ range: '0 - 2,000,000', rate: 'Fixed Base Tax', tax: 210000 });
                        slabRows.push({ range: '2,000,001 - ' + formatNearestRupee(annualIncome), rate: '20% of amount exceeding 2M', tax: excessTax });
                    } else if (annualIncome <= 6000000) {
                        var excessTax = (annualIncome - 4000000) * 0.25;
                        annualTax = 610000 + excessTax;
                        slabRows.push({ range: '0 - 4,000,000', rate: 'Fixed Base Tax', tax: 610000 });
                        slabRows.push({ range: '4,000,001 - ' + formatNearestRupee(annualIncome), rate: '25% of amount exceeding 4M', tax: excessTax });
                    } else if (annualIncome <= 8000000) {
                        var excessTax = (annualIncome - 6000000) * 0.30;
                        annualTax = 1110000 + excessTax;
                        slabRows.push({ range: '0 - 6,000,000', rate: 'Fixed Base Tax', tax: 1110000 });
                        slabRows.push({ range: '6,000,001 - ' + formatNearestRupee(annualIncome), rate: '30% of amount exceeding 6M', tax: excessTax });
                    } else {
                        var excessTax = (annualIncome - 8000000) * 0.35;
                        annualTax = 1710000 + excessTax;
                        slabRows.push({ range: '0 - 8,000,000', rate: 'Fixed Base Tax', tax: 1710000 });
                        slabRows.push({ range: '8,000,001 - ' + formatNearestRupee(annualIncome), rate: '35% of amount exceeding 8M', tax: excessTax });
                    }
                }
            }

            // SURCHARGE u/s 4AB (added in the review): 10% of the income tax where taxable income exceeds
            // PKR 10 million. Introduced for Tax Year 2025; salaried rate cut to 9% for TY2026 and
            // withdrawn for salaried from TY2027 (non-salaried stays at 10%). Applies to the salaried
            // and business slabs only - not to rental income or Profit on Debt under the final tax regime.
            var surchargeRate = 0;
            if (annualIncome > 10000000 && (type === 'salary' || type === 'business')) {
                if (year === '2025') surchargeRate = 0.10;
                else if (year === '2026') surchargeRate = (type === 'salary') ? 0.09 : 0.10;
                else if (year === '2027') surchargeRate = (type === 'salary') ? 0 : 0.10;
            }
            if (surchargeRate > 0) {
                var surchargeAmount = annualTax * surchargeRate;
                slabRows.push({
                    range: 'Surcharge u/s 4AB (taxable income above 10,000,000)',
                    rate: (surchargeRate * 100) + '% of income tax',
                    tax: surchargeAmount
                });
                annualTax += surchargeAmount;
            }

            // Round all final figures to the nearest rupee
            var roundedAnnualTax = Math.round(annualTax);
            var roundedMonthlyTax = Math.round(roundedAnnualTax / 12);
            var roundedNetAnnual = Math.round(annualIncome - roundedAnnualTax);

            var typeLabel = {
                'salary': 'Salaried Income',
                'business': 'Business / Non-Salaried',
                'rent': 'Rental Income',
                'profit_debt': 'Profit on Debt (Final Tax Regime)'
            }[document.getElementById('itc-type').value];

            if (isDebtConvertedToBusiness) {
                typeLabel += ' (Treated as Business Income)';
                document.getElementById('itc-note').style.display = 'block';
            } else {
                document.getElementById('itc-note').style.display = 'none';
            }

            var tbody = document.getElementById('itc-slab-details');
            tbody.innerHTML = '';
            slabRows.forEach(function(row) {
                var tr = document.createElement('tr');
                tr.innerHTML = '<td>' + row.range + '</td>' +
                               '<td>' + row.rate + '</td>' +
                               '<td>PKR ' + formatNearestRupee(row.tax) + '</td>';
                tbody.appendChild(tr);
            });

            document.getElementById('itc-summary-year').innerText = year;
            document.getElementById('itc-summary-type').innerText = typeLabel;
            document.getElementById('itc-summary-income').innerText = formatNearestRupee(annualIncome);
            document.getElementById('itc-annual-tax').innerText = formatNearestRupee(roundedAnnualTax);
            document.getElementById('itc-monthly-tax').innerText = formatNearestRupee(roundedMonthlyTax);
            document.getElementById('itc-net-annual').innerText = formatNearestRupee(roundedNetAnnual);
            
            document.getElementById('itc-output').style.display = 'block';

            // Update Calculate Tax button color and text clearly upon click
            if (submitBtn) {
                submitBtn.classList.add('itc-btn-calculated');
                submitBtn.innerText = 'Tax Calculated (Recalculate)';
            }
        });
    }
});
