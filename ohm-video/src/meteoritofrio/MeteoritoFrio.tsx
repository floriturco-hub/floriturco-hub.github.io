import narracion from "../../guion/meteoritofrio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Caida,
  Cierre,
  Corte,
  Entrada,
  Escarcha,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_METEORITOFRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MeteoritoFrio: React.FC = () => (
  <Short
    carpeta="meteoritofrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peliculas, hasta: T.meteorito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Entrada", desde: T.meteorito, hasta: T.roca, render: (t0) => <Entrada t0={t0} /> },
      { nombre: "Corte", desde: T.roca, hasta: T.frenado, render: (t0) => <Corte t0={t0} /> },
      { nombre: "Caida", desde: T.frenado, hasta: T.yp, render: (t0) => <Caida t0={t0} /> },
      { nombre: "Escarcha", desde: T.yp, hasta: T.eso, render: (t0) => <Escarcha t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Solo la capa de fuera se funde", T.desprende, T.roca, C.yellow],
      ["El centro sigue helado", T.helado, T.frenado, C.cyan],
    ]}
    tics={[0.5, T.funde, T.escarcha2]}
  />
);
