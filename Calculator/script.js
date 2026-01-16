document.addEventListener('DOMContentLoaded', () => {
	const clearBtn = document.getElementById('clear');
	const backspaceBtn = document.getElementById('backspace');
	const decimalBtn = document.getElementById('decimal');
	const equalsBtn = document.getElementById('equals');

	const calDisplay = document.getElementById('display');

	const numBtn = document.querySelectorAll('.number');
	const opBtn = document.querySelectorAll('.operator');

	let num1 = null;
	let num2 = null;
	let operator = '';
	let resultDisplayed = false;

	let currentInput = '';

	/* ---------------- NUMBER INPUT ---------------- */
	numBtn.forEach((btn) => {
		btn.addEventListener('click', () => {
			// If result was just shown, start fresh
			if (resultDisplayed) {
				currentInput = '';
				num1 = null;
				resultDisplayed = false;
			}

			currentInput += btn.textContent.trim();
			updateDisplay(currentInput);
			updateNumbers(currentInput);
		});
	});

	// Number input using keyboard
	document.addEventListener('keydown', (e) => {
		handleKeyboardInput(e);
	});

	function handleKeyboardInput(e) {
		const key = e.key;

		// Prevent Enter from submitting forms
		if (key === 'Enter') e.preventDefault();

		// Numbers 0–9
		if (key >= '0' && key <= '9') {
			numBtn.forEach((btn) => {
				if (btn.textContent.trim() === key) {
					btn.click();
				}
			});
			return;
		}

		// Enter
		if (key === '=' || key === 'Enter') {
			equalsBtn.click();
			return;
		}
		// Backspace
		if (key === 'Backspace') {
			backspaceBtn.click();
			return;
		}
		// Decimal
		if (key === '.') {
			decimalBtn.click();
			return;
		}
		// Escape
		if (key === 'Escape') {
			clearBtn.click();
			return;
		}

		// Operators
		if (key === '+') {
			clickOperator('+');
			return;
		}
		if (key === '-') {
			clickOperator('-');
			return;
		}
		if (key === '*') {
			clickOperator('×');
			return;
		}
		if (key === '/') {
			clickOperator('÷');
			return;
		}
	}

	// Operator helper function for keyboard config
	function clickOperator(symbol) {
		opBtn.forEach((btn) => {
			if (btn.textContent === symbol) {
				btn.click();
			}
		});
	}

	/* ---------------- OPERATOR INPUT ---------------- */
	opBtn.forEach((btn) => {
		btn.addEventListener('click', () => {
			// No first number yet → ignore operator
			if (num1 === null) return;

			// Clear operator UI
			opBtn.forEach((op) => op.classList.remove('selected'));

			// Chaining: evaluate only if second number exists
			if (operator !== '' && currentInput !== '') {
				const result = operate();

				if (result === undefined) {
					updateDisplay('ERROR');
					resetCal();
					return;
				}

				num1 = result;
				num2 = null;
				updateDisplay(Number(result.toFixed(10)));
			}

			operator = btn.textContent;
			currentInput = '';
			btn.classList.add('selected');
		});
	});

	/* ---------------- EQUALS ---------------- */
	equalsBtn.addEventListener('click', () => {
		evaluate();
		resultDisplayed = true;
	});

	/* ---------------- DECIMAL ---------------- */
	decimalBtn.addEventListener('click', () => {
		if (resultDisplayed) {
			currentInput = '';
			num1 = null;
			resultDisplayed = false;
		}

		if (currentInput === '') {
			currentInput = '0.';
			updateDisplay(currentInput);
			updateNumbers(currentInput);
			return;
		}

		// No more than one decimal point
		if (currentInput.includes('.')) return;

		currentInput += '.';
		updateDisplay(currentInput);
		updateNumbers(currentInput);
	});

	/* ---------------- CLEAR ---------------- */
	clearBtn.addEventListener('click', () => {
		resetCal();
		updateDisplay('----');
	});

	/* ---------------- BACKSPACE ---------------- */
	backspaceBtn.addEventListener('click', () => {
		if (resultDisplayed || currentInput === '') return;

		currentInput = currentInput.slice(0, -1);
		updateDisplay(currentInput);

		// If the user deletes the entire number, the calculator must forget that number internally too.
		if (currentInput === '') {
			operator === '' ? (num1 = null) : (num2 = null);
		} else {
			updateNumbers(currentInput);
		}
	});

	/* ---------------- CORE LOGIC ---------------- */
	function evaluate() {
		if (num1 !== null && num2 !== null && operator !== '') {
			const result = operate();

			if (result === undefined) {
				updateDisplay('ERROR');
				resetCal();
			} else {
				updateDisplay(Number(result.toFixed(10)));
				resetCal();
				num1 = result;
			}
		}
	}

	function operate() {
		if (operator === '+') return add(num1, num2);
		if (operator === '-') return subtract(num1, num2);
		if (operator === '×') return multiply(num1, num2);
		if (operator === '÷') return divide(num1, num2);
	}

	function add(a, b) {
		return a + b;
	}

	function subtract(a, b) {
		return a - b;
	}

	function multiply(a, b) {
		return a * b;
	}

	function divide(a, b) {
		if (b === 0) {
			return undefined;
		} else {
			return a / b;
		}
	}

	function updateNumbers(input) {
		if (input === '') return;

		const num = Number(input);
		// 1st operand or 2nd operand condition
		operator === '' ? (num1 = num) : (num2 = num);
	}

	function updateDisplay(value) {
		calDisplay.textContent = value;
	}

	function resetCal() {
		num1 = null;
		num2 = null;
		operator = '';
		currentInput = '';
		resultDisplayed = false;
		opBtn.forEach((op) => op.classList.remove('selected'));
	}
});
