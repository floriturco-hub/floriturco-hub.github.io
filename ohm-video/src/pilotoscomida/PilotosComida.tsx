import narracion from "../../guion/pilotoscomida/narracion.json";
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
  Horas,
  Regla,
  Riesgo,
  T,
} from "./Escenas";

export const DURACION_PILOTOSCOMIDA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PilotosComida: React.FC = () => (
  <Short
    carpeta="pilotoscomida"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cabina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cabina, hasta: T.cualquiera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Riesgo", desde: T.cualquiera, hasta: T.horas, render: (t0) => <Riesgo t0={t0} /> },
      { nombre: "Horas", desde: T.horas, hasta: T.yp, render: (t0) => <Horas t0={t0} /> },
      { nombre: "Regla", desde: T.yp, hasta: T.eso, render: (t0) => <Regla t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Si comen lo mismo, caen los dos", T.plato, T.horas, C.yellow],
      ["Platos distintos", T.distintos, T.eso, C.cyan],
    ]}
    tics={[0.6, T.juntos, T.distintos]}
  />
);
