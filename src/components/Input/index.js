import React from 'react';
import { InputContainer } from './styles';
import { formatDisplay } from '../../utils/format';

const Input = ({ value }) => {
  return (
    <InputContainer>
      <input disabled value={formatDisplay(value)} />
    </InputContainer>
  );
}

export default Input;