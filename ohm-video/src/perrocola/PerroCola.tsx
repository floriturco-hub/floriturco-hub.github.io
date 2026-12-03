import narracion from "../../guion/perrocola/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alerta,
  Bucle,
  Cierre,
  Emociones,
  Gancho,
  Lado,
  T,
} from "./Escenas";

export const DURACION_PERROCOLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroCola: React.FC = () => (
  <Short
    carpeta="perrocola"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.crees, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.crees, hasta: T.siempre, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Alerta", desde: T.siempre, hasta: T.baja, render: (t0) => <Alerta t0={t0} /> },
      { nombre: "Emociones", desde: T.baja, hasta: T.yp, render: (t0) => <Emociones t0={t0} /> },
      { nombre: "Lado", desde: T.yp, hasta: T.eso, render: (t0) => <Lado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Comunicación", T.comunicacion, T.baja, C.cyan],
      ["Asimetría", T.italiano, T.eso, C.yellow],
    ]}
    tics={[0.6, T.tension, T.derecha]}
  />
);
