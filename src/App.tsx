import { useState } from "react";
import { BarraInferior } from "./BarraInferior";
import { buscarPorId } from "./datos";
import { Ayuda } from "./pantallas/Ayuda";
import { Buscar, type ModoBusqueda } from "./pantallas/Buscar";
import { Indice } from "./pantallas/Indice";
import { Letra } from "./pantallas/Letra";
import { Noche } from "./pantallas/Noche";
import { Portada } from "./pantallas/Portada";
import { useRuta } from "./ruta";

export function App() {
  const ruta = useRuta();
  // La búsqueda se conserva al ir a una letra y volver.
  const [consulta, setConsulta] = useState("");
  const [modo, setModo] = useState<ModoBusqueda>("todo");

  if (ruta.pantalla === "portada") return <Portada />;

  let pantalla;
  if (ruta.pantalla === "buscar") {
    pantalla = <Buscar consulta={consulta} modo={modo} alCambiarConsulta={setConsulta} alCambiarModo={setModo} />;
  } else if (ruta.pantalla === "ayuda") {
    pantalla = <Ayuda />;
  } else if (ruta.pantalla === "noche") {
    pantalla = <Noche />;
  } else if (ruta.pantalla === "letra" && buscarPorId(ruta.id) >= 0) {
    pantalla = <Letra indice={buscarPorId(ruta.id)} desdeNoche={ruta.desdeNoche} />;
  } else {
    // Índice, o una dirección a un villancico que ya no existe.
    pantalla = <Indice />;
  }

  return (
    <>
      {pantalla}
      <BarraInferior ruta={ruta} />
    </>
  );
}
