import narracion from "../../guion/aranas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Boca,
  Bucle,
  Cierre,
  Dato,
  Gancho,
  Huyen,
  Monstruo,
  T,
} from "./Escenas";

export const DURACION_ARANAS_DORMIR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AranasDormir: React.FC = () => (
  <Short
    carpeta="aranas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ocho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ocho, hasta: T.arana, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Monstruo", desde: T.arana, hasta: T.vibraciones, render: (t0) => <Monstruo t0={t0} /> },
      { nombre: "Huyen", desde: T.vibraciones, hasta: T.boca, render: (t0) => <Huyen t0={t0} /> },
      { nombre: "Boca", desde: T.boca, hasta: T.dato2, render: (t0) => <Boca t0={t0} /> },
      { nombre: "Dato", desde: T.dato2, hasta: T.tranquilo, render: (t0) => <Dato t0={t0} /> },
      { nombre: "Cierre", desde: T.tranquilo, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Huyen de las vibraciones", T.huyen, T.boca, C.cyan],
      ["Dato sin confirmar", T.confirmar, T.tranquilo, C.red],
    ]}
    tics={[0.6, T.imposible, T.confirmar]}
  />
);
