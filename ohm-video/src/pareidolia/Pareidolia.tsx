import narracion from "../../guion/pareidolia/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Ancestro,
  Bebe,
  Bucle,
  Cierre,
  Gancho,
  Rapido,
  Zona,
  T,
} from "./Escenas";

export const DURACION_PAREIDOLIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Pareidolia: React.FC = () => (
  <Short
    carpeta="pareidolia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.enchufe, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.enchufe, hasta: T.pareidolia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Zona", desde: T.pareidolia, hasta: T.decimas, render: (t0) => <Zona t0={t0} /> },
      { nombre: "Rapido", desde: T.decimas, hasta: T.antepasados, render: (t0) => <Rapido t0={t0} /> },
      { nombre: "Ancestro", desde: T.antepasados, hasta: T.nacen2, render: (t0) => <Ancestro t0={t0} /> },
      { nombre: "Bebe", desde: T.nacen2, hasta: T.eso, render: (t0) => <Bebe t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Dos puntos y una línea: una cara", T.linea, T.decimas, C.yellow],
      ["Mejor equivocarse por exceso", T.exceso, T.nacen2, C.cyan],
    ]}
    tics={[0.6, T.linea, T.peligroso]}
  />
);
