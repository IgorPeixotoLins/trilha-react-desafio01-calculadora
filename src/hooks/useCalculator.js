import { useState } from 'react';

export const useCalculator = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');
  const [isResult, setIsResult] = useState(false);

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation('');
    setIsResult(false);
  };

  const calculate = (a, b, op) => {
    const valA = Number(a);
    const valB = Number(b);
    switch (op) {
      case '+': return valA + valB;
      case '-': return valA - valB;
      case '*': return valA * valB;
      case '/': return valB === 0 ? 'Erro' : valA / valB;
      default: return valB;
    }
  };

  const handleOperation = (operator) => {
    if (isResult) {
      setIsResult(false);
    }

    if (currentNumber === '0' && firstNumber === '0' && operation === '') return;

    if (operation === '') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0');
      setOperation(operator);
      console.log("Iniciando conta com:", currentNumber, operator);
    } else {
      const result = calculate(Number(firstNumber), Number(currentNumber), operation);
      setFirstNumber(String(result));
      setCurrentNumber('0');
      setOperation(operator);
      console.log("Calculando parcial:", firstNumber, operation, currentNumber, "->", result);
    }
  };

  const handleAddNumber = (num) => {
    if (isResult) {
      setCurrentNumber(num);
      setIsResult(false);
    } else {
      setCurrentNumber(prev => `${prev === '0' ? '' : prev}${num}`);
    }
  };

  const handleAddDecimal = () => {
    if (isResult) {
      setCurrentNumber('0.');
      setIsResult(false);
      return;
    }
    if (!currentNumber.includes('.')) {
      setCurrentNumber(prev => `${prev}.`);
    }
  };

  const handleEquals = () => {
    if (operation !== '') {
      const result = calculate(Number(firstNumber), Number(currentNumber), operation);
      console.log("Resultado final do Equals:", firstNumber, operation, currentNumber, "->", result);
      setCurrentNumber(String(result));
      setFirstNumber('0');
      setOperation('');
      setIsResult(true);
    }
  };

    return {
    currentNumber,
    handleOnClear,
    handleOperation,
    handleAddNumber,
    handleAddDecimal,
    handleEquals,
  };
};