import narracion from "../../guion/pinguino/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierra,
  Cierre,
  Fabrica,
  Gancho,
  Temperatura,
  Vasos,
  T,
} from "./Escenas";

export const DURACION_PINGUINO_PATAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PinguinoPatas: React.FC = () => (
  <Short
    carpeta="pinguino"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pinguino, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pinguino, hasta: T.arterias, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vasos", desde: T.arterias, hasta: T.pies, render: (t0) => <Vasos t0={t0} /> },
      { nombre: "Temperatura", desde: T.pies, hasta: T.cerrar, render: (t0) => <Temperatura t0={t0} /> },
      { nombre: "Cierra", desde: T.cerrar, hasta: T.ingenieros2, render: (t0) => <Cierra t0={t0} /> },
      { nombre: "Fabrica", desde: T.ingenieros2, hasta: T.eso, render: (t0) => <Fabrica t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sangre caliente calienta la fría", T.fria, T.pies, C.orange],
      ["Intercambiador de calor", T.intercambiador, T.eso, C.yellow],
    ]}
    tics={[0.6, T.cero, T.fabricas]}
  />
);
