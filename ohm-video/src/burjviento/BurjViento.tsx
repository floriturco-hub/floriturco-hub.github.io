import narracion from "../../guion/burjviento/narracion.json";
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
  Forma,
  Gancho,
  Punta,
  Vortices,
  T,
} from "./Escenas";

export const DURACION_BURJVIENTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BurjViento: React.FC = () => (
  <Short
    carpeta="burjviento"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.burj, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.burj, hasta: T.choca, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vortices", desde: T.choca, hasta: T.escalones, render: (t0) => <Vortices t0={t0} /> },
      { nombre: "Forma", desde: T.escalones, hasta: T.yp, render: (t0) => <Forma t0={t0} /> },
      { nombre: "Punta", desde: T.yp, hasta: T.asi, render: (t0) => <Punta t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Remolinos que empujan", T.remolinos, T.ritmo, C.cyan],
      ["Cambia de forma con la altura", T.escalones, T.yp, C.yellow],
    ]}
    tics={[0.6, T.planta, T.metro]}
  />
);
