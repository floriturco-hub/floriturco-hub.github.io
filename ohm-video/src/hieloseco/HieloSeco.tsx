import narracion from "../../guion/hieloseco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Baja,
  Bucle,
  Cierre,
  Co2,
  Gancho,
  Niebla,
  Presion,
  Sublima,
  T,
} from "./Escenas";

export const DURACION_HIELO_SECO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HieloSeco: React.FC = () => (
  <Short
    carpeta="hieloseco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.metes, hasta: T.dioxido, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Co2", desde: T.dioxido, hasta: T.calentarse, render: (t0) => <Co2 t0={t0} /> },
      { nombre: "Sublima", desde: T.calentarse, hasta: T.frio, render: (t0) => <Sublima t0={t0} /> },
      { nombre: "Niebla", desde: T.frio, hasta: T.pesa, render: (t0) => <Niebla t0={t0} /> },
      { nombre: "Baja", desde: T.pesa, hasta: T.derrite, render: (t0) => <Baja t0={t0} /> },
      { nombre: "Presion", desde: T.derrite, hasta: T.eso, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["CO₂ sólido a −78 °C", T.grados, T.calentarse, C.cyan],
      ["Pesa más que el aire", T.pesa, T.derrite, C.cyan],
    ]}
    tics={[0.6, T.directamente, T.presion]}
  />
);
