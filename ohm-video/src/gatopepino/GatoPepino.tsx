import narracion from "../../guion/gatopepino/narracion.json";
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
  NoHacer,
  Serpiente,
  Sorpresa,
  T,
} from "./Escenas";

export const DURACION_GATOPEPINO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoPepino: React.FC = () => (
  <Short
    carpeta="gatopepino"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.internet, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.internet, hasta: T.especial, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sorpresa", desde: T.especial, hasta: T.expertos, render: (t0) => <Sorpresa t0={t0} /> },
      { nombre: "Serpiente", desde: T.expertos, hasta: T.yp, render: (t0) => <Serpiente t0={t0} /> },
      { nombre: "NoHacer", desde: T.yp, hasta: T.eso, render: (t0) => <NoHacer t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Lo que asusta es la sorpresa", T.sorpresa, T.expertos, C.yellow],
      ["No lo asustes", T.estres, T.eso, C.cyan],
    ]}
    tics={[0.6, T.saltan, T.estres]}
  />
);
