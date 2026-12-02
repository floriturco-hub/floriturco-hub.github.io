import narracion from "../../guion/sonambulo/narracion.json";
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
  Despertar,
  Gancho,
  Guiar,
  Ninos,
  Profundo,
  T,
} from "./Escenas";

export const DURACION_SONAMBULO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Sonambulo: React.FC = () => (
  <Short
    carpeta="sonambulo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.sonambulismo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Profundo", desde: T.sonambulismo, hasta: T.ninos, render: (t0) => <Profundo t0={t0} /> },
      { nombre: "Ninos", desde: T.ninos, hasta: T.despertarlo, render: (t0) => <Ninos t0={t0} /> },
      { nombre: "Despertar", desde: T.despertarlo, hasta: T.hacer, render: (t0) => <Despertar t0={t0} /> },
      { nombre: "Guiar", desde: T.hacer, hasta: T.despertar, render: (t0) => <Guiar t0={t0} /> },
      { nombre: "Cierre", desde: T.despertar, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sueño profundo, sin consciencia", T.consciente, T.despertarlo, C.cyan],
      ["Guíalo con calma a la cama", T.cama, T.despertar, C.yellow],
    ]}
    tics={[0.6, T.profundo, T.golpe]}
  />
);
