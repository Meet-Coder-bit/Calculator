const inputBox = document.getElementById('inputBox');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', handleButtonClick);
});

document.addEventListener('keydown', handleKeyDown);

function handleButtonClick(e) {
  const buttonValue = e.target.textContent;
  processInput(buttonValue);
}

function handleKeyDown(e) {
  const key = e.key;

  if (key >= '0' && key <= '9') {
    processInput(key);
  } else if (key === '+') {
    e.preventDefault();
    processInput('+');
  } else if (key === '-') {
    e.preventDefault();
    processInput('-');
  } else if (key === '*') {
    e.preventDefault();
    processInput('*');
  } else if (key === '/') {
    e.preventDefault();
    processInput('/');
  } else if (key === '%') {
    e.preventDefault();
    processInput('%');
  } else if (key === '.') {
    e.preventDefault();
    processInput('.');
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    processInput('=');
  } else if (key === 'Backspace') {
    e.preventDefault();
    processInput('DEL');
  } else if (key === 'Delete' || key === 'c' || key === 'C') {
    e.preventDefault();
    processInput('AC');
  }
}

function processInput(value) {
  const currentValue = inputBox.value;

  if (value === 'AC') {
    inputBox.value = '';
  } else if (value === 'DEL') {
    inputBox.value = currentValue.slice(0, -1);
  } else if (value === '=') {
    try {
      const result = calculateExpression(currentValue);
      inputBox.value = result;
    } catch (error) {
      inputBox.value = 'Error';
      setTimeout(() => {
        inputBox.value = '';
      }, 1500);
    }
  } else if (value === '+' || value === '-' || value === '*' || value === '/' || value === '%') {
    if (currentValue && !isLastCharacterOperator(currentValue)) {
      inputBox.value += value;
    } else if (currentValue && value === '-') {
      inputBox.value += value;
    }
  } else if (value === '.') {
    const lastNumber = getLastNumber(currentValue);
    if (!lastNumber.includes('.')) {
      inputBox.value += value;
    }
  } else {
    if (currentValue === '0') {
      inputBox.value = value;
    } else {
      inputBox.value += value;
    }
  }
}

function isLastCharacterOperator(str) {
  const lastChar = str[str.length - 1];
  return ['+', '-', '*', '/', '%'].includes(lastChar);
}

function getLastNumber(str) {
  const operators = ['+', '-', '*', '/', '%'];
  let lastIndex = -1;

  for (let op of operators) {
    const index = str.lastIndexOf(op);
    if (index > lastIndex) {
      lastIndex = index;
    }
  }

  return str.slice(lastIndex + 1);
}

function calculateExpression(expression) {
  if (!expression) return '';

  try {
    let processedExpression = expression;

     const percentPattern = /(\d+\.?\d*)\s*([\+\-\*\/])\s*(\d+\.?\d*)%/g;
    
    processedExpression = processedExpression.replace(percentPattern, (match, num1, operator, num2) => {
      const first = parseFloat(num1);
      const second = parseFloat(num2);
      const percentValue = (first * second) / 100;
      
      return first + operator + percentValue;
    });

    const result = eval(processedExpression);
    return isNaN(result) ? '' : result;
  } catch {
    return '';
  }
}
