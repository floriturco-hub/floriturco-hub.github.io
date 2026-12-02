import narracion from "../../guion/lapizespacio/narracion.json";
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
  Fisher,
  Gancho,
  Mito,
  PlumaEspacial,
  Problemas,
  T,
} from "./Escenas";

export const DURACION_LAPIZ_ESPACIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LapizEspacio: React.FC = () => (
  <Short
    carpeta="lapizespacio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.historia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.historia, hasta: T.mito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.mito, hasta: T.nave, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Problemas", desde: T.nave, hasta: T.tinta, render: (t0) => <Problemas t0={t0} /> },
      { nombre: "PlumaEspacial", desde: T.tinta, hasta: T.pago2, render: (t0) => <PlumaEspacial t0={t0} /> },
      { nombre: "Fisher", desde: T.pago2, hasta: T.rusos4, render: (t0) => <Fisher t0={t0} /> },
      { nombre: "Cierre", desde: T.rusos4, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Lápiz en una nave: peligroso", T.grafito, T.tinta, C.red],
      ["La pagó un empresario", T.dinero, T.rusos4, C.yellow],
    ]}
    tics={[0.6, T.mito, T.rusos3]}
  />
);
