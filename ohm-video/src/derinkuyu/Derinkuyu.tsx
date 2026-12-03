import narracion from "../../guion/derinkuyu/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aire,
  Bucle,
  Cierre,
  Ciudad,
  Defensa,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DERINKUYU_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Derinkuyu: React.FC = () => (
  <Short
    carpeta="derinkuyu"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.turquia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.turquia, hasta: T.ciudad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ciudad", desde: T.ciudad, hasta: T.roca, render: (t0) => <Ciudad t0={t0} /> },
      { nombre: "Aire", desde: T.roca, hasta: T.yp, render: (t0) => <Aire t0={t0} /> },
      { nombre: "Defensa", desde: T.yp, hasta: T.eso, render: (t0) => <Defensa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ciudad de 80 m bajo tierra", T.ochenta, T.roca, C.yellow],
      ["Puertas de piedra rodantes", T.rodaban, T.eso, C.cyan],
    ]}
    tics={[0.6, T.derribo, T.rodaban]}
  />
);
