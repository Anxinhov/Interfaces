import { useState } from "react";

function Cadrado({valor, onCadradoClick, esGanador}) {
  
  return (<>
  {esGanador && <button
      className="square-winner"
      onClick={onCadradoClick}>
        {valor}
    </button>}
    {!esGanador && <button
      className="square"
      onClick={onCadradoClick}>
        {valor}
    </button>}

  </>
  )
}
export default function xogo(){
const [historial, setHistorial] = useState([Array(9).fill(null)])
const [movementoActual, setMovementoActual] = useState(0)
const cadradosActuais = historial[movementoActual]
const xTurno =(movementoActual % 2 === 0)
const [ascendente, setAscendente] = useState(true)
const [fila, setfila] = useState("0")
const [columna, setColumna] = useState("0")
const [lineaGanadora, setLineaGanadora] = useState([,,])
const [historialPosicion, setHistorialPosicion] = useState([Array(9).fill(null)])

function modificarPosicion(index){
  if(index % 3 == 0){
    setColumna("1")
  }else if(index % 3 == 1){
    setColumna("2")
  }else if(index % 3 == 2){
    setColumna("3")
  }else{
    setColumna("0")
  }
  if(index/3 < 1 && index/3 >=0){
    setfila("1")
  }else if(index/3 <2 && index/3 >=1){
    setfila("2")
  }else if(index/3 <3 && index/3 >=2){
    setfila("3")
  }else{
    setfila("0")
  }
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
  let ganador = [];
  for (let i = 0; i <ganadoras.length; i++){
    const [a,b,c] = ganadoras[i]
    
    if (cadrados[a] && cadrados[a] == cadrados[b] && cadrados[a] == cadrados[c]){
      ganador=cadrados[a]
      setLineaGanadora(""+ganadoras[i])
    }
  }
  return ganador
}
function listaPosiciones(index){
  if(index< historialPosicion.length-1){
    return historialPosicion[index+1]
  }else{
    return fila+","+columna
  }
}

function handleXogo(novosCadrados){
  const novoHistorial = [...historial.slice(0,movementoActual +1),novosCadrados]
  const novaPosicion = [...historialPosicion, fila+","+columna]
  setHistorial (novoHistorial)
  setMovementoActual (novoHistorial.length - 1);
  setHistorialPosicion(novaPosicion)
}
function ClickMovemento(index){
  novosCadrados
}
function saltarA(movemento) {
  setMovementoActual(movemento)
  if(movemento!=0){
  modificarPosicion(movemento-1)
  }else{
    modificarPosicion(-1)
  }
  setLineaGanadora([,,])
}
const movementos = historial.map(
  (movimiento, index) =><li key={index}>{index == movementoActual && <p>Estas en el turno #{movementoActual} ({fila},{columna})</p>}{index != movementoActual && <button onClick={()=>saltarA(index)}>{index == 0 && "Ir al inicio del juego"}{index != 0 && "Ir al movimiento #"+index +"("+listaPosiciones(index)+")"}</button>}</li>
)
  return<>
    <div className="game">
    <div className="game-info">
      <ol>
        {ascendente && movementos}{!ascendente && movementos.reverse()}
      </ol>
      <button onClick={() => setAscendente(!ascendente)}>Cambiar orden</button>
    </div>
    <div className="game-board">
      <Taboleiro xTurno={xTurno} cadrados={cadradosActuais} onXogar={handleXogo} modificarPosicion={modificarPosicion} calcularGanador={calcularGanador} lineaGanadora={lineaGanadora}/>
    </div>
    </div>
  </>
}

export function Taboleiro({xTurno, cadrados, onXogar, modificarPosicion, calcularGanador, lineaGanadora}) {

  let estado;
  const ganador = calcularGanador(cadrados);  

  if (ganador == "X" || ganador == "O"){
    estado = "Ganador: " + ganador;
  }else{
    estado = "Siguiente xogador: " + (xTurno? "X" : "O");
  }
  function handleClick(i){
    const novosCadrados = cadrados.slice();
    
    if (xTurno){
    novosCadrados[i] = "X";
    }else{
    novosCadrados[i] = "O";
    }
    onXogar(novosCadrados)
    modificarPosicion(i)
  }
  return (
  <>

    <div>{estado}</div>
    <div>
    {cadrados.map((cadrado,index) =><span key={index}><Cadrado valor={cadrados[index]} onCadradoClick={() => handleClick(index)} esGanador={lineaGanadora.includes(index)}/>{(index+1) % 3 === 0 && <div></div>}</span>)}
    </div>     
  </>);

}