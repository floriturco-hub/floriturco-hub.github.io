import narracion from "../../guion/ballenacanto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E020minutos,
  E1Estrofas,
  E2Lamismacan,
  E3Unexitovir,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_BALLENACANTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BallenaCanto: React.FC = () => (
  <Short
    carpeta="ballenacanto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.machos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E020minutos", desde: T.machos, hasta: T.azar, render: (t0) => <E020minutos t0={t0} /> },
      { nombre: "E1Estrofas", desde: T.azar, hasta: T.zona, render: (t0) => <E1Estrofas t0={t0} /> },
      { nombre: "E2Lamismacan", desde: T.zona, hasta: T.yp, render: (t0) => <E2Lamismacan t0={t0} /> },
      { nombre: "E3Unexitovir", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unexitovir t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["20 minutos", T.machos, T.azar, C.purpleLight],
      ["estrofas", T.azar, T.zona, C.yellow],
      ["la misma canción", T.zona, T.yp, C.cyan],
      ["un éxito viral", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.veinte, T.estrofas, T.hembras, T.contagia]}
  />
);
