import narracion from "../../guion/cucharasal/narracion.json";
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
  Corriente,
  Gancho,
  Iones,
  Para,
  T,
} from "./Escenas";

export const DURACION_CUCHARASAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CucharaSal: React.FC = () => (
  <Short
    carpeta="cucharasal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.japon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.japon, hasta: T.particulas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Iones", desde: T.particulas, hasta: T.bateria, render: (t0) => <Iones t0={t0} /> },
      { nombre: "Corriente", desde: T.bateria, hasta: T.yp, render: (t0) => <Corriente t0={t0} /> },
      { nombre: "Para", desde: T.yp, hasta: T.asi, render: (t0) => <Para t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El sodio da el sabor salado", T.sodio, T.bateria, C.yellow],
      ["Corriente débil: más sodio en la lengua", T.acerca, T.yp, C.cyan],
    ]}
    tics={[0.6, T.media, T.tension]}
  />
);
