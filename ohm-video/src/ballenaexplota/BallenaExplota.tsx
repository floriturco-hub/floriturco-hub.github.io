import narracion from "../../guion/ballenaexplota/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Auto,
  Bucle,
  Cierre,
  Explosion,
  Gancho,
  Plan,
  T,
} from "./Escenas";

export const DURACION_BALLENAEXPLOTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BallenaExplota: React.FC = () => (
  <Short
    carpeta="ballenaexplota"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.novecientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.novecientos, hasta: T.catorce, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Plan", desde: T.catorce, hasta: T.explosion, render: (t0) => <Plan t0={t0} /> },
      { nombre: "Explosion", desde: T.explosion, hasta: T.yp, render: (t0) => <Explosion t0={t0} /> },
      { nombre: "Auto", desde: T.yp, hasta: T.eso, render: (t0) => <Auto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El plan", T.ingenieros, T.explosion, C.orange],
      ["Lluvia de grasa", T.explosion, T.yp, C.red],
    ]}
    tics={[0.6, T.explosion, T.aplasto]}
  />
);
