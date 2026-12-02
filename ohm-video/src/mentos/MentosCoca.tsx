import narracion from "../../guion/mentos/narracion.json";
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
  Gas,
  Hunde,
  Light,
  Poros,
  T,
} from "./Escenas";

export const DURACION_MENTOS_COCA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MentosCoca: React.FC = () => (
  <Short
    carpeta="mentos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caramelos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.caramelos, hasta: T.quimica, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gas", desde: T.quimica, hasta: T.superficie, render: (t0) => <Gas t0={t0} /> },
      { nombre: "Poros", desde: T.superficie, hasta: T.pesado, render: (t0) => <Poros t0={t0} /> },
      { nombre: "Hunde", desde: T.pesado, hasta: T.light2, render: (t0) => <Hunde t0={t0} /> },
      { nombre: "Light", desde: T.light2, hasta: T.eso, render: (t0) => <Light t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["No es química: son burbujas", T.quimica, T.superficie, C.yellow],
      ["Poros: millones de burbujas", T.millones, T.pesado, C.cyan],
    ]}
    tics={[0.6, T.chorro, T.edulcorante]}
  />
);
