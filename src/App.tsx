import { ParamEditor } from './ParamEditor';
import type { Param, Model } from './ParamEditor';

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

function App() {
  return (
    <div>
      <h1>Param Editor</h1>
      <ParamEditor params={params} model={model} />
    </div>
  );
}

export default App;
