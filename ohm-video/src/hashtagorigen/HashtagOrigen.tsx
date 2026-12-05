import narracion from "../../guion/hashtagorigen/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nadieloque,
  E1Chrismessi,
  E2Sandiego,
  E3Octothorpe,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HASHTAGORIGEN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HashtagOrigen: React.FC = () => (
  <Short
    carpeta="hashtagorigen"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.redes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nadieloque", desde: T.redes, hasta: T.siete, render: (t0) => <E0Nadieloque t0={t0} /> },
      { nombre: "E1Chrismessi", desde: T.siete, hasta: T.frikis, render: (t0) => <E1Chrismessi t0={t0} /> },
      { nombre: "E2Sandiego", desde: T.frikis, hasta: T.yp, render: (t0) => <E2Sandiego t0={t0} /> },
      { nombre: "E3Octothorpe", desde: T.yp, hasta: T.eso, render: (t0) => <E3Octothorpe t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["nadie lo quería", T.redes, T.siete, C.purpleLight],
      ["Chris Messina", T.siete, T.frikis, C.yellow],
      ["San Diego", T.frikis, T.yp, C.cyan],
      ["octothorpe", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.principio, T.numeral, T.enlaces, T.octothorpe]}
  />
);
