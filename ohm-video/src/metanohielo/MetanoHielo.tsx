import narracion from "../../guion/metanohielo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capas,
  Cierre,
  Fondo,
  Fuego,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_METANOHIELO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MetanoHielo: React.FC = () => (
  <Short
    carpeta="metanohielo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.canada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.canada, hasta: T.abraham, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Fondo", desde: T.abraham, hasta: T.suben, render: (t0) => <Fondo t0={t0} /> },
      { nombre: "Capas", desde: T.suben, hasta: T.yf, render: (t0) => <Capas t0={t0} /> },
      { nombre: "Fuego", desde: T.yf, hasta: T.eso, render: (t0) => <Fuego t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Metano atrapado capa a capa", T.torres, T.yf, C.cyan],
      ["El metano es inflamable", T.enciende, T.eso, C.yellow],
    ]}
    tics={[0.6, T.metano, T.enciende]}
  />
);
