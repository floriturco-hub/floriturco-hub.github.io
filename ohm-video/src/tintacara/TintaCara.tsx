import narracion from "../../guion/tintacara/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Masqueperf,
  E1Impresorab,
  E2Suciencia,
  E3Elchip,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TINTACARA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TintaCara: React.FC = () => (
  <Short
    carpeta="tintacara"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.litro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Masqueperf", desde: T.litro, hasta: T.baratas, render: (t0) => <E0Masqueperf t0={t0} /> },
      { nombre: "E1Impresorab", desde: T.baratas, hasta: T.secarse, render: (t0) => <E1Impresorab t0={t0} /> },
      { nombre: "E2Suciencia", desde: T.secarse, hasta: T.yp, render: (t0) => <E2Suciencia t0={t0} /> },
      { nombre: "E3Elchip", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elchip t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["más que perfume", T.litro, T.baratas, C.purpleLight],
      ["impresora barata", T.baratas, T.secarse, C.yellow],
      ["su ciencia", T.secarse, T.yp, C.cyan],
      ["el chip", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.perfume, T.cuchillas, T.precio, T.rechazan]}
  />
);
