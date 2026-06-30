export const formatDisplay = (value) => {
  if (value === 'Erro') return value;
  if (value === '-') return '-';

  const [integerPart, decimalPart] = value.split('.');
  const formattedInteger = Number(integerPart).toLocaleString('pt-BR');

  if (value.includes('.')) {
    return `${formattedInteger},${decimalPart}`;
  }

  return formattedInteger;
};