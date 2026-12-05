import narracion from "../../guion/pirataparche/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unojomenos,
  E1Lateoria,
  E2Unojolisto,
  E3Cambiodeoj,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PIRATAPARCHE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PirataParche: React.FC = () => (
  <Short
    carpeta="pirataparche"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unojomenos", desde: T.peliculas, hasta: T.herida, render: (t0) => <E0Unojomenos t0={t0} /> },
      { nombre: "E1Lateoria", desde: T.herida, hasta: T.oscuridad, render: (t0) => <E1Lateoria t0={t0} /> },
      { nombre: "E2Unojolisto", desde: T.oscuridad, hasta: T.yp, render: (t0) => <E2Unojolisto t0={t0} /> },
      { nombre: "E3Cambiodeoj", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cambiodeoj t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un ojo menos", T.peliculas, T.herida, C.purpleLight],
      ["la teoría", T.herida, T.oscuridad, C.yellow],
      ["un ojo listo", T.oscuridad, T.yp, C.cyan],
      ["cambio de ojo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pelea, T.veinte, T.mitos, T.penumbra]}
  />
);
