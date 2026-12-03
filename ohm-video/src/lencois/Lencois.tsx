import narracion from "../../guion/lencois/narracion.json";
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
  Corte,
  Gancho,
  Lluvia,
  Peces,
  Seca,
  T,
} from "./Escenas";

export const DURACION_LENCOIS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Lencois: React.FC = () => (
  <Short
    carpeta="lencois"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.brasil, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.brasil, hasta: T.son, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lluvia", desde: T.son, hasta: T.arena, render: (t0) => <Lluvia t0={t0} /> },
      { nombre: "Corte", desde: T.arena, hasta: T.seca, render: (t0) => <Corte t0={t0} /> },
      { nombre: "Seca", desde: T.seca, hasta: T.yp, render: (t0) => <Seca t0={t0} /> },
      { nombre: "Peces", desde: T.yp, hasta: T.eso, render: (t0) => <Peces t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Roca impermeable bajo la arena", T.roca, T.seca, C.cyan],
      ["Peces dormidos en el barro", T.barro, T.eso, C.yellow],
    ]}
    tics={[0.6, T.cristalinas, T.huevos]}
  />
);
