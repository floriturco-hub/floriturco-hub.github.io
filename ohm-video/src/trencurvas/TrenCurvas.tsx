import narracion from "../../guion/trencurvas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ejerigido,
  E1Elproblema,
  E2Ruedasconi,
  E3Patinarian,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TRENCURVAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TrenCurvas: React.FC = () => (
  <Short
    carpeta="trencurvas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.eje, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ejerigido", desde: T.eje, hasta: T.curva, render: (t0) => <E0Ejerigido t0={t0} /> },
      { nombre: "E1Elproblema", desde: T.curva, hasta: T.conos, render: (t0) => <E1Elproblema t0={t0} /> },
      { nombre: "E2Ruedasconi", desde: T.conos, hasta: T.yp, render: (t0) => <E2Ruedasconi t0={t0} /> },
      { nombre: "E3Patinarian", desde: T.yp, hasta: T.eso, render: (t0) => <E3Patinarian t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["eje rígido", T.eje, T.curva, C.purpleLight],
      ["el problema", T.curva, T.conos, C.yellow],
      ["ruedas cónicas", T.conos, T.yp, C.cyan],
      ["patinarían", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.juntas, T.tren, T.estrecha, T.gastarian]}
  />
);
