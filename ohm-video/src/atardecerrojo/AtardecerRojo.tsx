import narracion from "../../guion/atardecerrojo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Camino,
  Cierre,
  Gancho,
  Rayleigh,
  Volcan,
  T,
} from "./Escenas";

export const DURACION_ATARDECERROJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AtardecerRojo: React.FC = () => (
  <Short
    carpeta="atardecerrojo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mediodia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mediodia, hasta: T.trae, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rayleigh", desde: T.trae, hasta: T.bajo, render: (t0) => <Rayleigh t0={t0} /> },
      { nombre: "Camino", desde: T.bajo, hasta: T.yp, render: (t0) => <Camino t0={t0} /> },
      { nombre: "Volcan", desde: T.yp, hasta: T.eso, render: (t0) => <Volcan t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["azul de día, rojo al final", T.mediodia, T.trae, C.orange],
      ["el azul rebota", T.trae, T.bajo, C.cyan],
      ["un camino larguísimo", T.bajo, T.yp, C.orange],
      ["Krakatoa 1883", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.pinta, T.dispersan, T.pierde, T.krakatoa, T.medio]}
  />
);
