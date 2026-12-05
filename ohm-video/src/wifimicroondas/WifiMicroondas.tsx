import narracion from "../../guion/wifimicroondas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elvideoset,
  E124ghz,
  E2Unapequena,
  E3Bandalibre,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_WIFIMICROONDAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const WifiMicroondas: React.FC = () => (
  <Short
    carpeta="wifimicroondas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.calientas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elvideoset", desde: T.calientas, hasta: T.radio, render: (t0) => <E0Elvideoset t0={t0} /> },
      { nombre: "E124ghz", desde: T.radio, hasta: T.cientos, render: (t0) => <E124ghz t0={t0} /> },
      { nombre: "E2Unapequena", desde: T.cientos, hasta: T.yp, render: (t0) => <E2Unapequena t0={t0} /> },
      { nombre: "E3Bandalibre", desde: T.yp, hasta: T.eso, render: (t0) => <E3Bandalibre t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el video se traba", T.calientas, T.radio, C.purpleLight],
      ["2,4 GHz", T.radio, T.cientos, C.yellow],
      ["una pequeña fuga", T.cientos, T.yp, C.cyan],
      ["banda libre", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.traba, T.agua, T.decima, T.ruido]}
  />
);
