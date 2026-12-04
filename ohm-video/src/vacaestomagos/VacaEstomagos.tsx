import narracion from "../../guion/vacaestomagos/narracion.json";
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
  Gancho,
  Partes,
  Rumen,
  Rumiar,
  Saliva,
  T,
} from "./Escenas";

export const DURACION_VACAESTOMAGOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VacaEstomagos: React.FC = () => (
  <Short
    carpeta="vacaestomagos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.realidad, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.realidad, hasta: T.pasto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rumen", desde: T.pasto, hasta: T.regurgita, render: (t0) => <Rumen t0={t0} /> },
      { nombre: "Rumiar", desde: T.regurgita, hasta: T.segunda, render: (t0) => <Rumiar t0={t0} /> },
      { nombre: "Partes", desde: T.segunda, hasta: T.yp, render: (t0) => <Partes t0={t0} /> },
      { nombre: "Saliva", desde: T.yp, hasta: T.eso, render: (t0) => <Saliva t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["uno en cuatro partes", T.realidad, T.pasto, C.yellow],
      ["el rumen", T.pasto, T.regurgita, C.cyan],
      ["rumiar", T.regurgita, T.segunda, C.orange],
      ["las otras tres partes", T.segunda, T.yp, C.purple],
      ["100 litros de saliva", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.partes, T.rumen, T.rumiar, T.cuarta, T.cien]}
  />
);
