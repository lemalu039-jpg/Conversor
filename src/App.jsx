import { useState } from 'react'


function App() {
  const [valor, setValor] = useState([])
  const [divisas, setDivisas] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [exito, setExito] = useState("")

    const consultar = async () => {
    const endpoint = "https://co.dolarapi.com/v1/cotizaciones"
    const respuesta = await fetch(endpoint)
    return respuesta.json()
  }

  const convertir = async () => { 
        setError("")
        setExito("")
        setDivisas([])

    if (!valor || valor <= 0) {
      setError("Ingresa un valor mayor a 0")
      return
    }
    
    // consulta del mensaje conversion realizada
    try {
      setLoading(true)

      const datos = await consultar()

      setDivisas(datos)
      setExito(`Conversión realizada desde ${valor} COP`)

      setLoading(false)

    } catch (error) {
      setLoading(false)
      setError("Error al obtener las tasas")
    }
  }

  const limpiar = () => {
    setValor("")
    setDivisas([])
    setError("")
    setExito("")
  }
  

  return (
    <div className="container">
      <h1>Conversor de Divisas</h1>

      <input 
      type="number"
      value={valor}
      onChange={(e) => setValor(e.target.value)} 
      placeholder="Ingresa el valor"
      />
       <div>
      <button onClick={convertir}>Convertir</button>
      <button onClick={limpiar}>Limpiar</button>
      </div>
     {/* Muestra el resultado de la conversión */}
     {/* function del const convertir */}

      {loading && <p>Cargando</p>}
      {exito && <p className="success">{exito}</p>}
      {error && <p className="error">{error}</p>}
     
      <div>
        {divisas.map((divisa, index) => {

          const conversion = Number(valor) / divisa.ultimoCierre

          return (
            <div key={index} className="card">
              <h3>{divisa.nombre} ({divisa.moneda})</h3>
              <p>{conversion.toFixed(2)} {divisa.moneda}</p>
              <small>
                1 {divisa.moneda} = {divisa.ultimoCierre} COP
              </small>
            </div>
          )
        })}
      </div>

    </div>
    

    
  )
}

export default App
