import narracion from "../../guion/ciclonasal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Ciclo,
  Cierre,
  Gancho,
  Horas,
  Notas,
  Tejido,
  Turnos,
  T,
} from "./Escenas";

export const DURACION_CICLO_NASAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CicloNasal: React.FC = () => (
  <Short
    carpeta="ciclonasal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.casi, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.casi, hasta: T.llama, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ciclo", desde: T.llama, hasta: T.dentro, render: (t0) => <Ciclo t0={t0} /> },
      { nombre: "Tejido", desde: T.dentro, hasta: T.cuerpo, render: (t0) => <Tejido t0={t0} /> },
      { nombre: "Turnos", desde: T.cuerpo, hasta: T.casi2, render: (t0) => <Turnos t0={t0} /> },
      { nombre: "Notas", desde: T.casi2, hasta: T.cada, render: (t0) => <Notas t0={t0} /> },
      { nombre: "Horas", desde: T.cada, hasta: T.eso, render: (t0) => <Horas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cornetes nasales", T.tejido, T.cuerpo, C.red],
      ["Turnos de 2 a 6 h", T.menos, T.eso, C.yellow],
    ]}
    tics={[0.6, T.llama, T.acuestas]}
  />
);
