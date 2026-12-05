import narracion from "../../guion/medusacerebro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sincerebro,
  E1Unared,
  E2Casiagua,
  E3Aprende,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MEDUSACEREBRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MedusaCerebro: React.FC = () => (
  <Short
    carpeta="medusacerebro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.quinientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sincerebro", desde: T.quinientos, hasta: T.red, render: (t0) => <E0Sincerebro t0={t0} /> },
      { nombre: "E1Unared", desde: T.red, hasta: T.noventa, render: (t0) => <E1Unared t0={t0} /> },
      { nombre: "E2Casiagua", desde: T.noventa, hasta: T.yp, render: (t0) => <E2Casiagua t0={t0} /> },
      { nombre: "E3Aprende", desde: T.yp, hasta: T.eso, render: (t0) => <E3Aprende t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin cerebro", T.quinientos, T.red, C.purpleLight],
      ["una red", T.red, T.noventa, C.yellow],
      ["casi agua", T.noventa, T.yp, C.cyan],
      ["aprende", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.huesos, T.arriba, T.sangre, T.intentos]}
  />
);
