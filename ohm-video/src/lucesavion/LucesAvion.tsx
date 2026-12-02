import narracion from "../../guion/lucesavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Ojos,
  Pasillo,
  Persianas,
  Riesgo,
  T,
} from "./Escenas";

export const DURACION_LUCES_AVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LucesAvion: React.FC = () => (
  <Short
    carpeta="lucesavion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.despegar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.despegar, hasta: T.despegue, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Riesgo", desde: T.despegue, hasta: T.evacuar, render: (t0) => <Riesgo t0={t0} /> },
      { nombre: "Ojos", desde: T.evacuar, hasta: T.persianas, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Persianas", desde: T.persianas, hasta: T.ojos2, render: (t0) => <Persianas t0={t0} /> },
      { nombre: "Pasillo", desde: T.ojos2, hasta: T.eso, render: (t0) => <Pasillo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Los ojos tardan en ver a oscuras", T.minutos, T.persianas, C.cyan],
      ["Ves mejor el pasillo y la salida", T.salida, T.eso, C.yellow],
    ]}
    tics={[0.6, T.emergencias, T.fuego]}
  />
);
