import { useState } from "react";

function App() {
  const [numero, setNumero] = useState(0);
  const [valor, setValor] = useState(0)
  const [valor2, setValor2] = useState(0)
  const [total, setTotal] = useState(0)
 
  function suma () {
setTotal(parseInt(valor) + parseInt(valor2))
  }

  function resta () {
    setTotal (parseInt(valor) - parseInt(valor2))
  }

function dividir () {
  setTotal (parseInt(valor) - parseInt(valor2))
}

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Contador: {numero}</h1>
      <button onClick={() => setNumero(numero + 1)}>
        Aumentar número
      </button>

      <button onClick={() => setNumero (numero - 1)}>
        Restar
      </button>

      <button onClick={() => setNumero(0)}>
Reset
      </button>

    <input type="text" placeholder="valor 1"  onChange={(e) => setValor(e.target.value)}  /> 
    <input type="text" placeholder="valor 2" onChange={(e) => setValor2(e.target.value)}/>

    <button onClick={() => suma()}>
      Suma
    </button>

    <button onClick={() => resta()}>
      Resta
    </button>

    <button onClick={() => dividir()}> 
      Dividir
    </button>
    <p>total: {total}</p>


    </div>

    
  );

}

export default App;