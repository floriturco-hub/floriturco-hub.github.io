import narracion from "../../guion/extintorco2/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unossegund,
  E1Eltriangul,
  E2Tresextint,
  E378c,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_EXTINTORCO2_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ExtintorCo2: React.FC = () => (
  <Short
    carpeta="extintorco2"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.chorro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unossegund", desde: T.chorro, hasta: T.triangulo, render: (t0) => <E0Unossegund t0={t0} /> },
      { nombre: "E1Eltriangul", desde: T.triangulo, hasta: T.polvo, render: (t0) => <E1Eltriangul t0={t0} /> },
      { nombre: "E2Tresextint", desde: T.polvo, hasta: T.yp, render: (t0) => <E2Tresextint t0={t0} /> },
      { nombre: "E378c", desde: T.yp, hasta: T.eso, render: (t0) => <E378c t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["unos segundos", T.chorro, T.triangulo, C.purpleLight],
      ["el triángulo", T.triangulo, T.polvo, C.yellow],
      ["tres extintores", T.polvo, T.yp, C.cyan],
      ["−78 °C", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.incendio, T.quitas, T.electricos, T.setenta]}
  />
);
