import narracion from "../../guion/panvolcan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calor,
  Cierre,
  Gancho,
  Horas,
  Olla,
  Resultado,
  T,
} from "./Escenas";

export const DURACION_PANVOLCAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PanVolcan: React.FC = () => (
  <Short
    carpeta="panvolcan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.islandia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.islandia, hasta: T.islandia2, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calor", desde: T.islandia2, hasta: T.olla, render: (t0) => <Calor t0={t0} /> },
      { nombre: "Olla", desde: T.olla, hasta: T.resultado, render: (t0) => <Olla t0={t0} /> },
      { nombre: "Resultado", desde: T.resultado, hasta: T.cuanto, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Horas", desde: T.cuanto, hasta: T.eso, render: (t0) => <Horas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El suelo volcánico es el horno", T.calor, T.resultado, C.yellow],
      ["Unas 24 horas enterrado", T.veinticuatro, T.eso, C.cyan],
    ]}
    tics={[0.6, T.cien, T.veinticuatro]}
  />
);
