import narracion from "../../guion/acaroscara/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Entusporos,
  E1Demodex,
  E2Vidanoctur,
  E3Sitienen,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ACAROSCARA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AcarosCara: React.FC = () => (
  <Short
    carpeta="acaroscara"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.adultos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Entusporos", desde: T.adultos, hasta: T.demodex, render: (t0) => <E0Entusporos t0={t0} /> },
      { nombre: "E1Demodex", desde: T.demodex, hasta: T.grasa, render: (t0) => <E1Demodex t0={t0} /> },
      { nombre: "E2Vidanoctur", desde: T.grasa, hasta: T.yp, render: (t0) => <E2Vidanoctur t0={t0} /> },
      { nombre: "E3Sitienen", desde: T.yp, hasta: T.eso, render: (t0) => <E3Sitienen t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["en tus poros", T.adultos, T.demodex, C.purpleLight],
      ["Demodex", T.demodex, T.grasa, C.yellow],
      ["vida nocturna", T.grasa, T.yp, C.cyan],
      ["sí tienen", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.poros, T.nariz, T.inofensivos, T.genoma]}
  />
);
