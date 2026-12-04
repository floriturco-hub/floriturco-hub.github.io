import narracion from "../../guion/buhocabeza/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Cuello,
  Gancho,
  Ojos,
  Tu,
  T,
} from "./Escenas";

export const DURACION_BUHOCABEZA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BuhoCabeza: React.FC = () => (
  <Short
    carpeta="buhocabeza"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.buho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.buho, hasta: T.ojos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ojos", desde: T.ojos, hasta: T.catorce, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Cuello", desde: T.catorce, hasta: T.yp, render: (t0) => <Cuello t0={t0} /> },
      { nombre: "Tu", desde: T.yp, hasta: T.eso, render: (t0) => <Tu t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["tres cuartos de vuelta", T.buho, T.ojos, C.purple],
      ["ojos que no se mueven", T.ojos, T.catorce, C.yellow],
      ["un cuello especial", T.catorce, T.yp, C.cyan],
      ["¿y tú?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.doscientos, T.tubos, T.arterias, T.brusco]}
  />
);
