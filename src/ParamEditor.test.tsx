import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import { ParamEditor, Param, Model } from './ParamEditor';

const params: Param[] = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' },
  ],
  colors: [],
};

describe('ParamEditor', () => {
  it('renders all params', () => {
    render(<ParamEditor params={params} model={model} />);
    expect(screen.getByText('Назначение')).toBeInTheDocument();
    expect(screen.getByText('Длина')).toBeInTheDocument();
  });

  it('initializes values from model', () => {
    render(<ParamEditor params={params} model={model} />);
    const inputs = screen.getAllByTestId('string-input');
    expect(inputs[0]).toHaveValue('повседневное');
    expect(inputs[1]).toHaveValue('макси');
  });

  it('returns updated model via getModel()', () => {
    const ref = React.createRef<ParamEditor>();

    render(<ParamEditor ref={ref} params={params} model={model} />);

    const inputs = screen.getAllByTestId('string-input');
    fireEvent.change(inputs[0], { target: { value: 'спортивное' } });

    const updatedModel = ref.current!.getModel();

    expect(updatedModel.paramValues).toEqual([
      { paramId: 1, value: 'спортивное' },
      { paramId: 2, value: 'макси' },
    ]);
  });
});
