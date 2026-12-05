import narracion from "../../guion/panmoho/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unamanchav,
  E1Esunhongo,
  E2Invadetodo,
  E3Quesosduro,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PANMOHO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PanMoho: React.FC = () => (
  <Short
    carpeta="panmoho"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mancha, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unamanchav", desde: T.mancha, hasta: T.hongo, render: (t0) => <E0Unamanchav t0={t0} /> },
      { nombre: "E1Esunhongo", desde: T.hongo, hasta: T.porosos, render: (t0) => <E1Esunhongo t0={t0} /> },
      { nombre: "E2Invadetodo", desde: T.porosos, hasta: T.yp, render: (t0) => <E2Invadetodo t0={t0} /> },
      { nombre: "E3Quesosduro", desde: T.yp, hasta: T.eso, render: (t0) => <E3Quesosduro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una mancha verde", T.mancha, T.hongo, C.purpleLight],
      ["es un hongo", T.hongo, T.porosos, C.yellow],
      ["invade todo", T.porosos, T.yp, C.cyan],
      ["quesos duros", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.trozo, T.raices, T.tostar, T.centimetros]}
  />
);
