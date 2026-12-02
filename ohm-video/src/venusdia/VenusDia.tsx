import narracion from "../../guion/venusdia/narracion.json";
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
  Definicion,
  Gancho,
  Numeros,
  Oeste,
  Reves,
  T,
} from "./Escenas";

export const DURACION_VENUS_DIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VenusDia: React.FC = () => (
  <Short
    carpeta="venusdia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.venus, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.venus, hasta: T.dia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Definicion", desde: T.dia, hasta: T.venus2, render: (t0) => <Definicion t0={t0} /> },
      { nombre: "Numeros", desde: T.venus2, hasta: T.reves, render: (t0) => <Numeros t0={t0} /> },
      { nombre: "Reves", desde: T.reves, hasta: T.sol3, render: (t0) => <Reves t0={t0} /> },
      { nombre: "Oeste", desde: T.sol3, hasta: T.asi, render: (t0) => <Oeste t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Su día dura más que su año", T.decir, T.reves, C.yellow],
      ["El sol sale por el oeste", T.oeste, T.asi, C.yellow],
    ]}
    tics={[0.6, T.decir, T.oeste]}
  />
);
