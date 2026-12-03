import narracion from "../../guion/maizpelos/narracion.json";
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
  Gancho,
  Huecos,
  Pares,
  Polen,
  T,
} from "./Escenas";

export const DURACION_MAIZPELOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MaizPelos: React.FC = () => (
  <Short
    carpeta="maizpelos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mazorca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mazorca, hasta: T.grano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Polen", desde: T.grano, hasta: T.recibe, render: (t0) => <Polen t0={t0} /> },
      { nombre: "Huecos", desde: T.recibe, hasta: T.yp, render: (t0) => <Huecos t0={t0} /> },
      { nombre: "Pares", desde: T.yp, hasta: T.eso, render: (t0) => <Pares t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Atrapan el polen", T.tubos, T.recibe, C.yellow],
      ["Flores en parejas", T.parejas, T.eso, C.orange],
    ]}
    tics={[0.6, T.fecunda, T.parejas]}
  />
);
