import narracion from "../../guion/ojomegapixeles/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0576mp,
  E1Notodoesni,
  E2Elrestobor,
  E3Pocosmegap,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OJOMEGAPIXELES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OjoMegapixeles: React.FC = () => (
  <Short
    carpeta="ojomegapixeles"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.internet, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0576mp", desde: T.internet, hasta: T.suponer, render: (t0) => <E0576mp t0={t0} /> },
      { nombre: "E1Notodoesni", desde: T.suponer, hasta: T.conos, render: (t0) => <E1Notodoesni t0={t0} /> },
      { nombre: "E2Elrestobor", desde: T.conos, hasta: T.yp, render: (t0) => <E2Elrestobor t0={t0} /> },
      { nombre: "E3Pocosmegap", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pocosmegap t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿576 MP?", T.internet, T.suponer, C.purpleLight],
      ["no todo es nítido", T.suponer, T.conos, C.yellow],
      ["el resto, borroso", T.conos, T.yp, C.cyan],
      ["pocos megapíxeles", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.setenta, T.centro, T.color, T.cerebro]}
  />
);
