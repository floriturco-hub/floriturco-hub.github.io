import narracion from "../../guion/calvicielados/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lacorona,
  E1Unahormona,
  E2Foliculoss,
  E3Semudan,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CALVICIELADOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CalvicieLados: React.FC = () => (
  <Short
    carpeta="calvicielados"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hombres, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lacorona", desde: T.hombres, hasta: T.hormona, render: (t0) => <E0Lacorona t0={t0} /> },
      { nombre: "E1Unahormona", desde: T.hormona, hasta: T.fino, render: (t0) => <E1Unahormona t0={t0} /> },
      { nombre: "E2Foliculoss", desde: T.fino, hasta: T.yp, render: (t0) => <E2Foliculoss t0={t0} /> },
      { nombre: "E3Semudan", desde: T.yp, hasta: T.eso, render: (t0) => <E3Semudan t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la corona", T.hombres, T.hormona, C.purpleLight],
      ["una hormona", T.hormona, T.fino, C.yellow],
      ["folículos sensibles", T.fino, T.yp, C.cyan],
      ["se mudan", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.nuca, T.encogiendo, T.lados, T.resistentes]}
  />
);
