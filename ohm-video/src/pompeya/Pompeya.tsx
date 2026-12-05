import narracion from "../../guion/pompeya/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elvesubio,
  E1Lanubeardi,
  E2Capsuladel,
  E3Yeso,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_POMPEYA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Pompeya: React.FC = () => (
  <Short
    carpeta="pompeya"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vesubio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elvesubio", desde: T.vesubio, hasta: T.nube, render: (t0) => <E0Elvesubio t0={t0} /> },
      { nombre: "E1Lanubeardi", desde: T.nube, hasta: T.ceniza, render: (t0) => <E1Lanubeardi t0={t0} /> },
      { nombre: "E2Capsuladel", desde: T.ceniza, hasta: T.yp, render: (t0) => <E2Capsuladel t0={t0} /> },
      { nombre: "E3Yeso", desde: T.yp, hasta: T.eso, render: (t0) => <E3Yeso t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el Vesubio", T.vesubio, T.nube, C.purpleLight],
      ["la nube ardiente", T.nube, T.ceniza, C.yellow],
      ["cápsula del tiempo", T.ceniza, T.yp, C.cyan],
      ["yeso", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.romana, T.minutos, T.olvidada, T.yeso]}
  />
);
