import narracion from "../../guion/tormentasolar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Carrington,
  Cierre,
  Gancho,
  Hoy,
  Telegrafo,
  T,
} from "./Escenas";

export const DURACION_TORMENTASOLAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TormentaSolar: React.FC = () => (
  <Short
    carpeta="tormentasolar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ochocientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ochocientos, hasta: T.carrington, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Carrington", desde: T.carrington, hasta: T.telegrafo, render: (t0) => <Carrington t0={t0} /> },
      { nombre: "Telegrafo", desde: T.telegrafo, hasta: T.yp, render: (t0) => <Telegrafo t0={t0} /> },
      { nombre: "Hoy", desde: T.yp, hasta: T.eso, render: (t0) => <Hoy t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Evento Carrington", T.carrington, T.telegrafo, C.orange],
      ["Telégrafos locos", T.telegrafo, T.yp, C.cyan],
    ]}
    tics={[0.6, T.destello, T.choco, T.doce]}
  />
);
