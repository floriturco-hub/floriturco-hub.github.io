import narracion from "../../guion/einsteinreprobo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calculo,
  Cierre,
  Gancho,
  Origenes,
  Respuesta,
  T,
} from "./Escenas";

export const DURACION_EINSTEINREPROBO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EinsteinReprobo: React.FC = () => (
  <Short
    carpeta="einsteinreprobo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.seguro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.seguro, hasta: T.falso, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calculo", desde: T.falso, hasta: T.origenes, render: (t0) => <Calculo t0={t0} /> },
      { nombre: "Origenes", desde: T.origenes, hasta: T.yp, render: (t0) => <Origenes t0={t0} /> },
      { nombre: "Respuesta", desde: T.yp, hasta: T.eso, render: (t0) => <Respuesta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¡Falso!", T.falso, T.origenes, C.red],
      ["Escala suiza", T.seis, T.yp, C.cyan],
    ]}
    tics={[0.6, T.calculo, T.nunca]}
  />
);
