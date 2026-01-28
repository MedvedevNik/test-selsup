import React from 'react';
import StringInput from './StringInput';
import type { ParamInputProps } from './StringInput';

export interface Param {
  id: number;
  name: string;
  type: 'string';
}

export interface ParamValue {
  paramId: number;
  value: string;
}

export interface Color {
  id: number;
  name: string;
}

export interface Model {
  paramValues: ParamValue[];
  colors: Color[];
}

export interface Props {
  params: Param[];
  model: Model;
}

interface State {
  values: Record<number, string>;
}




const paramInputMap: Record<
  Param['type'],
  React.FC<ParamInputProps>
> = {
  string: StringInput,
};


export class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    const values: Record<number, string> = {};

    props.params.forEach((param) => {
      const existing = props.model.paramValues.find(
        (v) => v.paramId === param.id
      );
      values[param.id] = existing?.value ?? '';
    });

    this.state = { values };
  }

  handleChange = (paramId: number, value: string) => {
    this.setState((prev) => ({
      values: {
        ...prev.values,
        [paramId]: value,
      },
    }));
  };

  public getModel(): Model {
    return {
      ...this.props.model,
      paramValues: Object.entries(this.state.values).map(
        ([paramId, value]) => ({
          paramId: Number(paramId),
          value,
        })
      ),
    };
  }

  render() {
    const { params } = this.props;
    const { values } = this.state;

    return (
      <div>
        {params.map((param) => {
          const InputComponent = paramInputMap[param.type];

          return (
            <div key={param.id}>
              <label>{param.name}</label>
              <InputComponent
                value={values[param.id]}
                onChange={(v: string) => this.handleChange(param.id, v)}
              />
            </div>
          );
        })}
      </div>
    );
  }
}
