import narracion from "../../guion/gatoamasa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Baba,
  Bucle,
  Cierre,
  Gancho,
  Gatito,
  Olor,
  T,
} from "./Escenas";

export const DURACION_GATOAMASA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoAmasa: React.FC = () => (
  <Short
    carpeta="gatoamasa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sube, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sube, hasta: T.gatitos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gatito", desde: T.gatitos, hasta: T.ademas, render: (t0) => <Gatito t0={t0} /> },
      { nombre: "Olor", desde: T.ademas, hasta: T.yp, render: (t0) => <Olor t0={t0} /> },
      { nombre: "Baba", desde: T.yp, hasta: T.eso, render: (t0) => <Baba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["como si hiciera pan", T.sube, T.gatitos, C.orange],
      ["un gesto de bebé", T.gatitos, T.ademas, C.yellow],
      ["te marca como suyo", T.ademas, T.yp, C.cyan],
      ["agua en la boca", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.empuja, T.leche, T.marcan, T.boca]}
  />
);
