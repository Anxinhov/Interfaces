// Versión estática: solo JSX, map y key (contenido de la unidad)
//

import { useState } from "react";


function Cadrado({valor, onCadradoClick, index, ganador}) {
  return (<>
  {ganador && <button
      className="square-winner"
      onClick={onCadradoClick}>
        {valor}
    </button>}
    {!ganador && <button
      className="square"
      onClick={onCadradoClick}>
        {valor}
    </button>}
  
  </>
  )
}

function calcularGanador(cadrados) {
  const ganadoras = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ]
  let ganador = ["","",""];
  for (let i = 0; i <ganadoras.length; i++){
    const [a,b,c] = ganadoras[i]
    if (cadrados[a] && cadrados[a] == cadrados[b] && cadrados[a] == cadrados[c]){
      return { 
        ganador: cadrados[a], linea: [a, b, c] 
      }
    }
  }
  return null
}

export default function xogo(){
const [historial, setHistorial] = useState([
    { cadrados: Array(9).fill(null), posicion: null },
  ])
const [movementoActual, setMovementoActual] = useState(0)
const cadradosActuais = historial[movementoActual].cadrados
const xTurno =(movementoActual % 2 === 0)
const [ascendente, setAscendente] = useState(true)


function handleXogo(novosCadrados, posicion){
  const novoHistorial = [...historial.slice(0,movementoActual +1),{cadrados: novosCadrados,posicion: posicion}]
  setHistorial (novoHistorial)
  setMovementoActual (novoHistorial.length - 1);
  
}

function ClickMovemento(index){
  novosCadrados
}

function saltarA(movemento) {
  setMovementoActual(movemento)
}

const coordenadas = [
  "(1, 1)", "(2, 1)", "(3, 1)",
  "(1, 2)", "(2, 2)", "(3, 2)",
  "(1, 3)", "(2, 3)", "(3, 3)"
]

const movementos = historial.map(
  (paso, index) => {
  let localizacion = ""
  if (paso.posicion !== null) {
    localizacion = " " + coordenadas[paso.posicion]
  }

  let textoBoton = "Ir al movimiento " + index + localizacion
  if (index === 0) {
    textoBoton = "Ir al inicio del juego"
  }

  return (
    <li key={index}>
      {index === movementoActual ? (
        <div>Estás en el movimiento {index + localizacion}</div>
      ) : (
        <button onClick={() => saltarA(index)}>{textoBoton}</button>
      )}
    </li>
  )
})
  return<>
    <div className="game">
    <div className="game-info">
      <ol>
        {ascendente && movementos}{!ascendente && movementos.reverse()} 
      </ol>
      <button onClick={() => setAscendente(!ascendente)}>Cambiar orden</button>
    </div>
    <div className="game-board">
      <Taboleiro xTurno={xTurno} cadrados={cadradosActuais} onXogar={handleXogo}/>
    </div>
    </div>
  </>
}
export function Taboleiro({xTurno, cadrados, onXogar,}) {
  
  let estado;
  const resultado = calcularGanador(cadrados)
  const ganador = resultado ? resultado.ganador : null
  const linea = resultado ? resultado.linea : []

  
  if (ganador){
    estado = "Ganador: " + cadrados[linea[0]];
  }else{
    estado = "Siguiente xogador: " + (xTurno? "X" : "O");
  }

  function handleClick(i, ganador){
    const novosCadrados = cadrados.slice();
    
    if (xTurno){
    novosCadrados[i] = "X";
    }else{
    novosCadrados[i] = "O";
    }
    onXogar(novosCadrados, i)
    
  }
  return (
  <>
    
    <div>{estado}</div>
    <div>
    {cadrados.map((cadrado,index) => {
      return <span key={index}><Cadrado valor={cadrados[index]} onCadradoClick={() => handleClick(index, ganador)} index={index} ganador={linea.includes(index)}/>{(index+1) % 3 === 0 &&<div></div>}</span>
      })}
    </div>     
  </>);

}