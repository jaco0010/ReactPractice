import { useState } from 'react'

function App() {
  const [luz, setLuz] = useState("APAGADO")

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>La luz está: {luz}</h1>
      
      <button onClick={() => setLuz("PRENDIDA")}>Prender</button>
      <button onClick={() => setLuz("APAGADA")}>Apagar</button>
    </div>
  )
}

export default App