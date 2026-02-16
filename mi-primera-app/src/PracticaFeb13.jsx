import { useState } from 'react'

function PracticaFeb13() {
  const [color, setColor] = useState("gray")

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ 
        width: '50px', 
        height: '50px', 
        borderRadius: '50%', 
        background: color, 
        margin: '20px auto' 
      }}></div>

      <button onClick={() => setColor("red")}>Rojo</button>
      <button onClick={() => setColor("yellow")}>Amarillo</button>
      <button onClick={() => setColor("green")}>Verde</button>
      <button onClick={() => setColor("gray")}>Apagar</button>
    </div>
  )
}

export default PracticaFeb13