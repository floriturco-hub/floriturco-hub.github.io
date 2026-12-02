import narracion from "../../guion/atrapanieblas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Camanchaca,
  Cerveza,
  Cierre,
  Gancho,
  Gotas,
  Litros,
  Mallas,
  T,
} from "./Escenas";

export const DURACION_ATRAPANIEBLAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Atrapanieblas: React.FC = () => (
  <Short
    carpeta="atrapanieblas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.atacama, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.atacama, hasta: T.mar, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Camanchaca", desde: T.mar, hasta: T.atrapanieblas, render: (t0) => <Camanchaca t0={t0} /> },
      { nombre: "Mallas", desde: T.atrapanieblas, hasta: T.chocan, render: (t0) => <Mallas t0={t0} /> },
      { nombre: "Gotas", desde: T.chocan, hasta: T.litros, render: (t0) => <Gotas t0={t0} /> },
      { nombre: "Litros", desde: T.litros, hasta: T.fabrican2, render: (t0) => <Litros t0={t0} /> },
      { nombre: "Cerveza", desde: T.fabrican2, hasta: T.asi, render: (t0) => <Cerveza t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Gotitas que se juntan en la malla", T.juntan, T.litros, C.cyan],
      ["Sin motores ni electricidad", T.electricidad, T.fabrican2, C.yellow],
    ]}
    tics={[0.6, T.camanchaca, T.canaleta]}
  />
);
