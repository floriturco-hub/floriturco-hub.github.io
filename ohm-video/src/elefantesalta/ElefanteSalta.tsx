import narracion from "../../guion/elefantesalta/narracion.json";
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
  Columnas,
  Corre,
  Gancho,
  Resorte,
  T,
} from "./Escenas";

export const DURACION_ELEFANTESALTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ElefanteSalta: React.FC = () => (
  <Short
    carpeta="elefantesalta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nadar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nadar, hasta: T.africano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Columnas", desde: T.africano, hasta: T.tendones, render: (t0) => <Columnas t0={t0} /> },
      { nombre: "Resorte", desde: T.tendones, hasta: T.yp, render: (t0) => <Resorte t0={t0} /> },
      { nombre: "Corre", desde: T.yp, hasta: T.eso, render: (t0) => <Corre t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Patas como columnas", T.columnas, T.tendones, C.cyan],
      ["Siempre una pata en el suelo", T.pata, T.eso, C.yellow],
    ]}
    tics={[0.6, T.romperles, T.pata]}
  />
);
