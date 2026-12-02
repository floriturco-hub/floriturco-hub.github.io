import narracion from "../../guion/perroscolor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cambio,
  Cierre,
  Conos,
  Dos,
  Gancho,
  Pelota,
  Vista,
  T,
} from "./Escenas";

export const DURACION_PERROS_COLOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerrosColor: React.FC = () => (
  <Short
    carpeta="perroscolor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.negro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.negro, hasta: T.mito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Conos", desde: T.mito, hasta: T.dos, render: (t0) => <Conos t0={t0} /> },
      { nombre: "Dos", desde: T.dos, hasta: T.azules, render: (t0) => <Dos t0={t0} /> },
      { nombre: "Vista", desde: T.azules, hasta: T.cambio, render: (t0) => <Vista t0={t0} /> },
      { nombre: "Cambio", desde: T.cambio, hasta: T.confunden2, render: (t0) => <Cambio t0={t0} /> },
      { nombre: "Pelota", desde: T.confunden2, hasta: T.perro2, render: (t0) => <Pelota t0={t0} /> },
      { nombre: "Cierre", desde: T.perro2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Perros: 2 conos (azul y amarillo)", T.dos, T.azules, C.yellow],
      ["Rojo sobre verde: casi igual", T.tono, T.perro2, C.yellow],
    ]}
    tics={[0.6, T.mito, T.tono]}
  />
);
