import narracion from "../../guion/calambreplatano/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Amedianoch,
  E1Faltapotas,
  E2Nerviosloc,
  E3Estirar,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CALAMBREPLATANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CalambrePlatano: React.FC = () => (
  <Short
    carpeta="calambreplatano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.medianoche, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Amedianoch", desde: T.medianoche, hasta: T.contrae, render: (t0) => <E0Amedianoch t0={t0} /> },
      { nombre: "E1Faltapotas", desde: T.contrae, hasta: T.nervios, render: (t0) => <E1Faltapotas t0={t0} /> },
      { nombre: "E2Nerviosloc", desde: T.nervios, hasta: T.yp, render: (t0) => <E2Nerviosloc t0={t0} /> },
      { nombre: "E3Estirar", desde: T.yp, hasta: T.eso, render: (t0) => <E3Estirar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a medianoche", T.medianoche, T.contrae, C.purpleLight],
      ["¿falta potasio?", T.contrae, T.nervios, C.yellow],
      ["nervios locos", T.nervios, T.yp, C.cyan],
      ["estirar", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.piedra, T.estudios, T.punta, T.estirar]}
  />
);
