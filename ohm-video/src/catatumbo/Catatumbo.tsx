import narracion from "../../guion/catatumbo/narracion.json";
import { duracionShort, palabrasDe, Short, SIN_LOGO } from "../components/Short";
import { C } from "../theme";
import { Cierre, Datos, Dia, Faro, Gancho, Mapa, Noche, Nube, Record, T } from "./Escenas";

export const DURACION_CATATUMBO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10) y calidad alta (§11).
export const Catatumbo: React.FC = () => (
  <Short
    carpeta="catatumbo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lago, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Mapa", desde: T.lago, hasta: T.relampago, render: (t0) => <Mapa t0={t0} /> },
      { nombre: "Datos", desde: T.relampago, hasta: T.porque, render: (t0) => <Datos t0={t0} /> },
      { nombre: "Dia", desde: T.porque, hasta: T.noche, render: (t0) => <Dia t0={t0} /> },
      { nombre: "Noche", desde: T.noche, hasta: T.nubes, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Nube", desde: T.nubes, hasta: T.ve, render: (t0) => <Nube t0={t0} /> },
      { nombre: "Faro", desde: T.ve, hasta: T.recordFin, render: (t0) => <Faro t0={t0} /> },
      { nombre: "Record", desde: T.recordFin, hasta: T.unos, render: (t0) => <Record t0={t0} /> },
      { nombre: "Cierre", desde: T.unos, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cargas eléctricas", T.cargas, T.rayo, C.yellow],
      ["Faro natural", T.faro, T.recordFin, C.yellow],
    ]}
    tics={[0.6, T.rayo, T.lugar]}
  />
);
