import narracion from "../../guion/cereal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Borde,
  Bucle,
  Cierre,
  Gancho,
  Hondonada,
  Tension,
  Trampolin,
  T,
} from "./Escenas";

export const DURACION_CEREAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerealJunta: React.FC = () => (
  <Short
    carpeta="cereal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aros, hasta: T.flota, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Trampolin", desde: T.flota, hasta: T.cerca, render: (t0) => <Trampolin t0={t0} /> },
      { nombre: "Hondonada", desde: T.cerca, hasta: T.tension, render: (t0) => <Hondonada t0={t0} /> },
      { nombre: "Tension", desde: T.tension, hasta: T.borde2, render: (t0) => <Tension t0={t0} /> },
      { nombre: "Borde", desde: T.borde2, hasta: T.eso, render: (t0) => <Borde t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Tensión superficial", T.tension, T.borde2, C.cyan],
      ["Menisco: la rampa", T.rampa, T.eso, C.yellow],
    ]}
    tics={[0.6, T.hunde, T.sube]}
  />
);
