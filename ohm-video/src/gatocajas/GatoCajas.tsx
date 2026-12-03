import narracion from "../../guion/gatocajas/narracion.json";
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
  Escondite,
  Gancho,
  Instinto,
  Refugio,
  T,
} from "./Escenas";

export const DURACION_GATOCAJAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoCajas: React.FC = () => (
  <Short
    carpeta="gatocajas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.juguete, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.juguete, hasta: T.cazadores, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Instinto", desde: T.cazadores, hasta: T.caja, render: (t0) => <Instinto t0={t0} /> },
      { nombre: "Escondite", desde: T.caja, hasta: T.yp, render: (t0) => <Escondite t0={t0} /> },
      { nombre: "Refugio", desde: T.yp, hasta: T.eso, render: (t0) => <Refugio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cazador y presa", T.cazadores, T.caja, C.orange],
      ["Escondite cálido", T.caja, T.yp, C.yellow],
    ]}
    tics={[0.6, T.presas, T.adaptaron]}
  />
);
