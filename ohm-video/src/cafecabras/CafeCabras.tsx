import narracion from "../../guion/cafecabras/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Kaldi,
  E1Cabrasloca,
  E2Lacafeina,
  E3Elaroma,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CAFECABRAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CafeCabras: React.FC = () => (
  <Short
    carpeta="cafecabras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.etiopia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Kaldi", desde: T.etiopia, hasta: T.saltaban, render: (t0) => <E0Kaldi t0={t0} /> },
      { nombre: "E1Cabrasloca", desde: T.saltaban, hasta: T.cafeto, render: (t0) => <E1Cabrasloca t0={t0} /> },
      { nombre: "E2Lacafeina", desde: T.cafeto, hasta: T.yp, render: (t0) => <E2Lacafeina t0={t0} /> },
      { nombre: "E3Elaroma", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elaroma t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Kaldi", T.etiopia, T.saltaban, C.purpleLight],
      ["cabras locas", T.saltaban, T.cafeto, C.yellow],
      ["la cafeína", T.cafeto, T.yp, C.cyan],
      ["el aroma", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.kaldi, T.energia, T.yemen, T.aroma]}
  />
);
