import { useState } from 'react';
import Num from './Num.jsx';  
import Btn from './Btn.jsx';

function App() {
  const [num, setNum] = useState(0);

  return (
    <div>
      <Num num={num} />
      <Btn num={num} setNum={setNum} />
    </div>
  )
}

export default App
