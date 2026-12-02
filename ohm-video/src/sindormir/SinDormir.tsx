import narracion from "../../guion/sindormir/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alucina,
  Bucle,
  Cierre,
  Cuanto,
  Dias,
  Gancho,
  Micro,
  Records,
  T,
} from "./Escenas";

export const DURACION_SIN_DORMIR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SinDormir: React.FC = () => (
  <Short
    carpeta="sindormir"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estudiante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.estudiante, hasta: T.randy, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Dias", desde: T.randy, hasta: T.alucinaciones, render: (t0) => <Dias t0={t0} /> },
      { nombre: "Alucina", desde: T.alucinaciones, hasta: T.apaga, render: (t0) => <Alucina t0={t0} /> },
      { nombre: "Micro", desde: T.apaga, hasta: T.records, render: (t0) => <Micro t0={t0} /> },
      { nombre: "Records", desde: T.records, hasta: T.aguanto, render: (t0) => <Records t0={t0} /> },
      { nombre: "Cuanto", desde: T.aguanto, hasta: T.eso, render: (t0) => <Cuanto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Microsueños: segundos apagado", T.microsuenos, T.records, C.cyan],
      ["264 horas sin dormir", T.once, T.eso, C.yellow],
    ]}
    tics={[0.6, T.persona, T.doscientas]}
  />
);
