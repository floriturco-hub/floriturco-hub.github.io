import narracion from "../../guion/tigrenaranja/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Naranjachi,
  E1Tresconos,
  E2Dosconos,
  E3Seveverde,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TIGRENARANJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TigreNaranja: React.FC = () => (
  <Short
    carpeta="tigrenaranja"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.chillon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Naranjachi", desde: T.chillon, hasta: T.truco, render: (t0) => <E0Naranjachi t0={t0} /> },
      { nombre: "E1Tresconos", desde: T.truco, hasta: T.ciervos, render: (t0) => <E1Tresconos t0={t0} /> },
      { nombre: "E2Dosconos", desde: T.ciervos, hasta: T.yp, render: (t0) => <E2Dosconos t0={t0} /> },
      { nombre: "E3Seveverde", desde: T.yp, hasta: T.eso, render: (t0) => <E3Seveverde t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["naranja chillón", T.chillon, T.truco, C.purpleLight],
      ["tres conos", T.truco, T.ciervos, C.yellow],
      ["dos conos", T.ciervos, T.yp, C.cyan],
      ["se ve verde", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.selva, T.rojo, T.rayas, T.tarde]}
  />
);
