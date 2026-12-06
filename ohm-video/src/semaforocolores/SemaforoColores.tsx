import narracion from "../../guion/semaforocolores/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Rojoamaril,
  E1Lostrenes,
  E2Laluzblanc,
  E3Elprimero,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SEMAFOROCOLORES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SemaforoColores: React.FC = () => (
  <Short
    carpeta="semaforocolores"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.amarillo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Rojoamaril", desde: T.amarillo, hasta: T.trenes, render: (t0) => <E0Rojoamaril t0={t0} /> },
      { nombre: "E1Lostrenes", desde: T.trenes, hasta: T.estrella, render: (t0) => <E1Lostrenes t0={t0} /> },
      { nombre: "E2Laluzblanc", desde: T.estrella, hasta: T.yp, render: (t0) => <E2Laluzblanc t0={t0} /> },
      { nombre: "E3Elprimero", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elprimero t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["rojo, amarillo, verde", T.amarillo, T.trenes, C.purpleLight],
      ["los trenes", T.trenes, T.estrella, C.yellow],
      ["la luz blanca", T.estrella, T.yp, C.cyan],
      ["el primero", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.planeta, T.blanco, T.lejos, T.exploto]}
  />
);
