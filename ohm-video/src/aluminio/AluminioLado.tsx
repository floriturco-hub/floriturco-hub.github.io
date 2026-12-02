import narracion from "../../guion/aluminio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Antiadherente,
  Bucle,
  Cierre,
  Gancho,
  Igual,
  Nada,
  Rodillos,
  T,
} from "./Escenas";

export const DURACION_ALUMINIO_LADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AluminioLado: React.FC = () => (
  <Short
    carpeta="aluminio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.unos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.unos, hasta: T.verdad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nada", desde: T.verdad, hasta: T.fabricante, render: (t0) => <Nada t0={t0} /> },
      { nombre: "Igual", desde: T.fabricante, hasta: T.excepcion, render: (t0) => <Igual t0={t0} /> },
      { nombre: "Antiadherente", desde: T.excepcion, hasta: T.caras2, render: (t0) => <Antiadherente t0={t0} /> },
      { nombre: "Rodillos", desde: T.caras2, hasta: T.importa, render: (t0) => <Rodillos t0={t0} /> },
      { nombre: "Cierre", desde: T.importa, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Casi no cambia nada", T.nada, T.fabricante, C.yellow],
      ["Rodillo: brillante · hoja: mate", T.sale, T.importa, C.white],
    ]}
    tics={[0.6, T.igual, T.mate]}
  />
);
