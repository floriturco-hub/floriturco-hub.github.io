import narracion from "../../guion/estalactitaslentas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Colmillosd,
  E1Aguaacida,
  E2Anilloaani,
  E3Tym,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESTALACTITASLENTAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstalactitasLentas: React.FC = () => (
  <Short
    carpeta="estalactitaslentas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colmillos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Colmillosd", desde: T.colmillos, hasta: T.lluvia, render: (t0) => <E0Colmillosd t0={t0} /> },
      { nombre: "E1Aguaacida", desde: T.lluvia, hasta: T.dioxido, render: (t0) => <E1Aguaacida t0={t0} /> },
      { nombre: "E2Anilloaani", desde: T.dioxido, hasta: T.yp, render: (t0) => <E2Anilloaani t0={t0} /> },
      { nombre: "E3Tym", desde: T.yp, hasta: T.eso, render: (t0) => <E3Tym t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["colmillos de piedra", T.colmillos, T.lluvia, C.purpleLight],
      ["agua ácida", T.lluvia, T.dioxido, C.yellow],
      ["anillo a anillo", T.dioxido, T.yp, C.cyan],
      ["T y M", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.eternos, T.gotea, T.miles, T.montana]}
  />
);
