import narracion from "../../guion/olimpovolcan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Noenlatier,
  E1Monteolimp,
  E2Sinplacas,
  E3Unallanura,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OLIMPOVOLCAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlimpoVolcan: React.FC = () => (
  <Short
    carpeta="olimpovolcan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tierra, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Noenlatier", desde: T.tierra, hasta: T.olimpo, render: (t0) => <E0Noenlatier t0={t0} /> },
      { nombre: "E1Monteolimp", desde: T.olimpo, hasta: T.placas, render: (t0) => <E1Monteolimp t0={t0} /> },
      { nombre: "E2Sinplacas", desde: T.placas, hasta: T.yp, render: (t0) => <E2Sinplacas t0={t0} /> },
      { nombre: "E3Unallanura", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unallanura t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no en la Tierra", T.tierra, T.olimpo, C.purpleLight],
      ["Monte Olimpo", T.olimpo, T.placas, C.yellow],
      ["sin placas", T.placas, T.yp, C.cyan],
      ["una llanura", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.everest, T.polonia, T.gravedad, T.llanura]}
  />
);
