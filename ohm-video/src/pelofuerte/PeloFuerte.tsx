import narracion from "../../guion/pelofuerte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Parecefrag,
  E1Unacuerda,
  E2Ciengramos,
  E3Doselefant,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PELOFUERTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PeloFuerte: React.FC = () => (
  <Short
    carpeta="pelofuerte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cabello, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Parecefrag", desde: T.cabello, hasta: T.queratina, render: (t0) => <E0Parecefrag t0={t0} /> },
      { nombre: "E1Unacuerda", desde: T.queratina, hasta: T.gramos, render: (t0) => <E1Unacuerda t0={t0} /> },
      { nombre: "E2Ciengramos", desde: T.gramos, hasta: T.yp, render: (t0) => <E2Ciengramos t0={t0} /> },
      { nombre: "E3Doselefant", desde: T.yp, hasta: T.eso, render: (t0) => <E3Doselefant t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["parece frágil", T.cabello, T.queratina, C.purpleLight],
      ["una cuerda", T.queratina, T.gramos, C.yellow],
      ["cien gramos", T.gramos, T.yp, C.cyan],
      ["dos elefantes", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.arrancas, T.cuerda, T.metales, T.elefantes]}
  />
);
