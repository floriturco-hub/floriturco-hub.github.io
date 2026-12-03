import narracion from "../../guion/plantasgritan/narracion.json";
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
  Experimento,
  Gancho,
  Oyentes,
  Ultrasonido,
  T,
} from "./Escenas";

export const DURACION_PLANTASGRITAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlantasGritan: React.FC = () => (
  <Short
    carpeta="plantasgritan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuando, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuando, hasta: T.veintitres, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Experimento", desde: T.veintitres, hasta: T.ultrasonidos, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Ultrasonido", desde: T.ultrasonidos, hasta: T.yp, render: (t0) => <Ultrasonido t0={t0} /> },
      { nombre: "Oyentes", desde: T.yp, hasta: T.eso, render: (t0) => <Oyentes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Clics ultrasónicos", T.agua, T.programa, C.cyan],
      ["Quién las oye", T.polillas, T.eso, C.yellow],
    ]}
    tics={[0.6, T.microfonos, T.chasquidos, T.polillas]}
  />
);
