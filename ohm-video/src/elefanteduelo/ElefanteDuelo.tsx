import narracion from "../../guion/elefanteduelo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sequedan,
  E1Eladios,
  E2Comounduel,
  E3Loshuesos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ELEFANTEDUELO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ElefanteDuelo: React.FC = () => (
  <Short
    carpeta="elefanteduelo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.manada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sequedan", desde: T.manada, hasta: T.trompa, render: (t0) => <E0Sequedan t0={t0} /> },
      { nombre: "E1Eladios", desde: T.trompa, hasta: T.sienten, render: (t0) => <E1Eladios t0={t0} /> },
      { nombre: "E2Comounduel", desde: T.sienten, hasta: T.yp, render: (t0) => <E2Comounduel t0={t0} /> },
      { nombre: "E3Loshuesos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Loshuesos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["se quedan", T.manada, T.trompa, C.purpleLight],
      ["el adiós", T.trompa, T.sienten, C.yellow],
      ["como un duelo", T.sienten, T.yp, C.cyan],
      ["los huesos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.horas, T.india, T.familiares, T.craneo]}
  />
);
