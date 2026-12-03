import narracion from "../../guion/ojosahara/narracion.json";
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
  Crater,
  Cupula,
  Espacio,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OJOSAHARA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OjoSahara: React.FC = () => (
  <Short
    carpeta="ojosahara"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mauritania, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mauritania, hasta: T.richat, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Crater", desde: T.richat, hasta: T.magma, render: (t0) => <Crater t0={t0} /> },
      { nombre: "Cupula", desde: T.magma, hasta: T.yp, render: (t0) => <Cupula t0={t0} /> },
      { nombre: "Espacio", desde: T.yp, hasta: T.eso, render: (t0) => <Espacio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["No es un cráter", T.impacto, T.magma, C.red],
      ["Cúpula de roca gastada en anillos", T.capas, T.yp, C.yellow],
    ]}
    tics={[0.6, T.impacto, T.cebolla]}
  />
);
