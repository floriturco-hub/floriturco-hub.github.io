import narracion from "../../guion/muralla/narracion.json";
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
  Medidas,
  Orbita,
  Visible,
  Yang,
  T,
} from "./Escenas";

export const DURACION_MURALLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MurallaEspacio: React.FC = () => (
  <Short
    carpeta="muralla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.datos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.datos, hasta: T.gran, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Medidas", desde: T.gran, hasta: T.estacion, render: (t0) => <Medidas t0={t0} /> },
      { nombre: "Orbita", desde: T.estacion, hasta: T.cambio, render: (t0) => <Orbita t0={t0} /> },
      { nombre: "Visible", desde: T.cambio, hasta: T.astronauta2, render: (t0) => <Visible t0={t0} /> },
      { nombre: "Yang", desde: T.astronauta2, hasta: T.la2, render: (t0) => <Yang t0={t0} /> },
      { nombre: "Cierre", desde: T.la2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Solo ~6 m de ancho", T.ancho, T.estacion, C.red],
      ["Yang Liwei, 2003", T.yang, T.la2, C.cyan],
    ]}
    tics={[0.6, T.altura, T.vio]}
  />
);
