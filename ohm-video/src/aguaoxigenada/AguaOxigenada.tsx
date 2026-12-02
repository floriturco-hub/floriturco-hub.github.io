import narracion from "../../guion/aguaoxigenada/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Catalasa,
  Cierre,
  Formula,
  Gancho,
  Medicos,
  Mito,
  Sangre,
  T,
} from "./Escenas";

export const DURACION_AGUA_OXIGENADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AguaOxigenada: React.FC = () => (
  <Short
    carpeta="aguaoxigenada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.raspon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.raspon, hasta: T.atomo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Formula", desde: T.atomo, hasta: T.celulas, render: (t0) => <Formula t0={t0} /> },
      { nombre: "Catalasa", desde: T.celulas, hasta: T.sangre, render: (t0) => <Catalasa t0={t0} /> },
      { nombre: "Sangre", desde: T.sangre, hasta: T.germenes, render: (t0) => <Sangre t0={t0} /> },
      { nombre: "Mito", desde: T.germenes, hasta: T.medicos2, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Medicos", desde: T.medicos2, hasta: T.eso, render: (t0) => <Medicos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Catalasa: H₂O₂ → agua + oxígeno", T.rompe, T.sangre, C.cyan],
      ["Retrasa la cicatrización", T.cicatrizacion, T.eso, C.orange],
    ]}
    tics={[0.6, T.rompe, T.limpia]}
  />
);
