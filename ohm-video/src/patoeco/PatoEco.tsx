import narracion from "../../guion/patoeco/narracion.json";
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
  Hembras,
  Mezcla,
  Prueba,
  T,
} from "./Escenas";

export const DURACION_PATOECO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PatoEco: React.FC = () => (
  <Short
    carpeta="patoeco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mito, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mito, hasta: T.tres, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Prueba", desde: T.tres, hasta: T.apaga, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Mezcla", desde: T.apaga, hasta: T.yp, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Hembras", desde: T.yp, hasta: T.eso, render: (t0) => <Hembras t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sí hace eco", T.si, T.yp, C.cyan],
      ["Solo las hembras", T.hembras, T.eso, C.yellow],
    ]}
    tics={[0.6, T.si, T.hembras]}
  />
);
