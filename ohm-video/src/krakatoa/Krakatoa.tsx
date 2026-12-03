import narracion from "../../guion/krakatoa/narracion.json";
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
  Explosion,
  Gancho,
  Grito,
  Vueltas,
  T,
} from "./Escenas";

export const DURACION_KRAKATOA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Krakatoa: React.FC = () => (
  <Short
    carpeta="krakatoa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ochocientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ochocientos, hasta: T.krakatoa, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Explosion", desde: T.krakatoa, hasta: T.onda, render: (t0) => <Explosion t0={t0} /> },
      { nombre: "Vueltas", desde: T.onda, hasta: T.yp, render: (t0) => <Vueltas t0={t0} /> },
      { nombre: "Grito", desde: T.yp, hasta: T.eso, render: (t0) => <Grito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["4800 km", T.indico, T.onda, C.orange],
      ["Vueltas al mundo", T.onda, T.yp, C.yellow],
    ]}
    tics={[0.6, T.estallo, T.onda, T.rojo]}
  />
);
