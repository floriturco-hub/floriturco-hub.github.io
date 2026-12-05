import narracion from "../../guion/hongosred/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unared,
  E1Micorrizas,
  E2Lainternet,
  E3Pocaeviden,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HONGOSRED_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HongosRed: React.FC = () => (
  <Short
    carpeta="hongosred"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hilos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unared", desde: T.hilos, hasta: T.micorrizas, render: (t0) => <E0Unared t0={t0} /> },
      { nombre: "E1Micorrizas", desde: T.micorrizas, hasta: T.experimentos, render: (t0) => <E1Micorrizas t0={t0} /> },
      { nombre: "E2Lainternet", desde: T.experimentos, hasta: T.yp, render: (t0) => <E2Lainternet t0={t0} /> },
      { nombre: "E3Pocaeviden", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pocaeviden t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una red", T.hilos, T.micorrizas, C.purpleLight],
      ["micorrizas", T.micorrizas, T.experimentos, C.yellow],
      ["la internet del bosque", T.experimentos, T.yp, C.cyan],
      ["poca evidencia", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.raices, T.azucares, T.internet, T.evidencia]}
  />
);
