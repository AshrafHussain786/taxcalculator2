/* Simple Calculator tool — moved from the original utility-tools plugin. */
        let display = '0';
        let previousValue = null;
        let operation = null;
        let waitingForOperand = false;

        function updateDisplay() {
            document.getElementById('display').textContent = display;
        }

        function inputNumber(num) {
            if (waitingForOperand) {
                display = String(num);
                waitingForOperand = false;
            } else {
                display = display === '0' ? String(num) : display + num;
            }
            updateDisplay();
        }

        function inputOperation(nextOperation) {
            const inputValue = parseFloat(display);

            if (previousValue === null) {
                previousValue = inputValue;
            } else if (operation) {
                const currentValue = previousValue || 0;
                const newValue = performCalculation(currentValue, inputValue, operation);

                display = String(newValue);
                previousValue = newValue;
                updateDisplay();
            }

            waitingForOperand = true;
            operation = nextOperation;
        }

        function performCalculation(firstValue, secondValue, operation) {
            switch (operation) {
                case '+':
                    return firstValue + secondValue;
                case '-':
                    return firstValue - secondValue;
                case '*':
                    return firstValue * secondValue;
                case '/':
                    return firstValue / secondValue;
                default:
                    return secondValue;
            }
        }

        function calculate() {
            const inputValue = parseFloat(display);

            if (previousValue !== null && operation) {
                const newValue = performCalculation(previousValue, inputValue, operation);
                display = String(newValue);
                previousValue = null;
                operation = null;
                waitingForOperand = true;
                updateDisplay();
            }
        }

        function clearCalculator() {
            display = '0';
            previousValue = null;
            operation = null;
            waitingForOperand = false;
            updateDisplay();
        }

        function inputDecimal() {
            if (waitingForOperand) {
                display = '0.';
                waitingForOperand = false;
            } else if (display.indexOf('.') === -1) {
                display = display + '.';
            }
            updateDisplay();
        }