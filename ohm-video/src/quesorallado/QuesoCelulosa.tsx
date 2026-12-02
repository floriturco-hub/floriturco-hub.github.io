import narracion from "../../guion/quesorallado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Celulosa,
  Cierre,
  Fibra,
  Gancho,
  Grumos,
  Polvo,
  Respuesta,
  T,
} from "./Escenas";

export const DURACION_QUESO_CELULOSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const QuesoCelulosa: React.FC = () => (
  <Short
    carpeta="quesorallado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.etiqueta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.etiqueta, hasta: T.rallas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Grumos", desde: T.rallas, hasta: T.evitarlo, render: (t0) => <Grumos t0={t0} /> },
      { nombre: "Polvo", desde: T.evitarlo, hasta: T.usados, render: (t0) => <Polvo t0={t0} /> },
      { nombre: "Celulosa", desde: T.usados, hasta: T.misma, render: (t0) => <Celulosa t0={t0} /> },
      { nombre: "Fibra", desde: T.misma, hasta: T.peligrosa, render: (t0) => <Fibra t0={t0} /> },
      { nombre: "Respuesta", desde: T.peligrosa, hasta: T.tu2, render: (t0) => <Respuesta t0={t0} /> },
      { nombre: "Cierre", desde: T.tu2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Antiaglomerante", T.antiaglomerante, T.usados, C.yellow],
      ["Celulosa = fibra vegetal", T.celulosa2, T.peligrosa, C.cyan],
    ]}
    tics={[0.6, T.grumos, T.peligrosa]}
  />
);
