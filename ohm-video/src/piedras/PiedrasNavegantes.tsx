import narracion from "../../guion/piedras/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Arrastran,
  Bucle,
  Cierre,
  Gancho,
  Gps,
  Hielo,
  Laguna,
  Teorias,
  Valle,
  T,
} from "./Escenas";

export const DURACION_PIEDRAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiedrasNavegantes: React.FC = () => (
  <Short
    carpeta="piedras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.valle, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Valle", desde: T.valle, hasta: T.y, render: (t0) => <Valle t0={t0} /> },
      { nombre: "Bucle", desde: T.y, hasta: T.durante, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Teorias", desde: T.durante, hasta: T.hasta, render: (t0) => <Teorias t0={t0} /> },
      { nombre: "Gps", desde: T.hasta, hasta: T.invierno, render: (t0) => <Gps t0={t0} /> },
      { nombre: "Laguna", desde: T.invierno, hasta: T.por, render: (t0) => <Laguna t0={t0} /> },
      { nombre: "Hielo", desde: T.por, hasta: T.placas2, render: (t0) => <Hielo t0={t0} /> },
      { nombre: "Arrastran", desde: T.placas2, hasta: T.asi, render: (t0) => <Arrastran t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Racetrack Playa", T.valle, T.y, C.yellow],
      ["Hielo + brisa", T.brisa, T.asi, C.cyan],
    ]}
    tics={[0.6, T.gps, T.rompe]}
  />
);
