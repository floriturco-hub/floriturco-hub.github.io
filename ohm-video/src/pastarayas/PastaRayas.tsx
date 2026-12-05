import narracion from "../../guion/pastarayas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Franjasper,
  E1Sincompart,
  E2Unapiezaco,
  E3Espesa,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PASTARAYAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PastaRayas: React.FC = () => (
  <Short
    carpeta="pastarayas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aprietas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Franjasper", desde: T.aprietas, hasta: T.compartimentos, render: (t0) => <E0Franjasper t0={t0} /> },
      { nombre: "E1Sincompart", desde: T.compartimentos, hasta: T.pieza, render: (t0) => <E1Sincompart t0={t0} /> },
      { nombre: "E2Unapiezaco", desde: T.pieza, hasta: T.yp, render: (t0) => <E2Unapiezaco t0={t0} /> },
      { nombre: "E3Espesa", desde: T.yp, hasta: T.eso, render: (t0) => <E3Espesa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["franjas perfectas", T.aprietas, T.compartimentos, C.purpleLight],
      ["sin compartimentos", T.compartimentos, T.pieza, C.yellow],
      ["una pieza con agujeros", T.pieza, T.yp, C.cyan],
      ["espesa", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.franjas, T.blanca, T.arrastra, T.remolinos]}
  />
);
