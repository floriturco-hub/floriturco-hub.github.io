import narracion from "../../guion/cuervoscaras/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aprenden,
  Bucle,
  Cierre,
  Experimento,
  Gancho,
  Persiguen,
  Rencor,
  T,
} from "./Escenas";

export const DURACION_CUERVOSCARAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CuervosCaras: React.FC = () => (
  <Short
    carpeta="cuervoscaras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.seattle, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.seattle, hasta: T.seis, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Experimento", desde: T.seis, hasta: T.campus, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Persiguen", desde: T.campus, hasta: T.raro, render: (t0) => <Persiguen t0={t0} /> },
      { nombre: "Aprenden", desde: T.raro, hasta: T.yp, render: (t0) => <Aprenden t0={t0} /> },
      { nombre: "Rencor", desde: T.yp, hasta: T.eso, render: (t0) => <Rencor t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Recuerdan la cara", T.perseguian, T.raro, C.red],
      ["Rencor de 17 años", T.diecisiete, T.eso, C.yellow],
    ]}
    tics={[0.6, T.perseguian, T.todavia]}
  />
);
