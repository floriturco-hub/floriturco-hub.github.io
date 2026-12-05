import narracion from "../../guion/unaspies/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Adestiempo,
  E1Trescontra,
  E2Golpesyroc,
  E3Lacampeona,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_UNASPIES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UnasPies: React.FC = () => (
  <Short
    carpeta="unaspies"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.semana, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Adestiempo", desde: T.semana, hasta: T.milimetros, render: (t0) => <E0Adestiempo t0={t0} /> },
      { nombre: "E1Trescontra", desde: T.milimetros, hasta: T.golpe, render: (t0) => <E1Trescontra t0={t0} /> },
      { nombre: "E2Golpesyroc", desde: T.golpe, hasta: T.yp, render: (t0) => <E2Golpesyroc t0={t0} /> },
      { nombre: "E3Lacampeona", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lacampeona t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a destiempo", T.semana, T.milimetros, C.purpleLight],
      ["tres contra uno", T.milimetros, T.golpe, C.yellow],
      ["golpes y roces", T.golpe, T.yp, C.cyan],
      ["la campeona", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.aguantan, T.riego, T.verano, T.dominante]}
  />
);
