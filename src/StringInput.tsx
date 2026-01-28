import React from 'react';

interface ParamInputProps {
  value: string;
  onChange: (value: string) => void;
}

const StringInput: React.FC<ParamInputProps> = ({ value, onChange }) => (
  <input
    data-testid="string-input"
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default StringInput;
