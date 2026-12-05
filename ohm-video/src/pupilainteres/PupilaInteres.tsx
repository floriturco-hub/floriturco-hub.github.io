import narracion from "../../guion/pupilainteres/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sincambiar,
  E1Seabre,
  E2Sedilata,
  E3Belladona,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PUPILAINTERES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PupilaInteres: React.FC = () => (
  <Short
    carpeta="pupilainteres"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pupilas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sincambiar", desde: T.pupilas, hasta: T.oscuridad, render: (t0) => <E0Sincambiar t0={t0} /> },
      { nombre: "E1Seabre", desde: T.oscuridad, hasta: T.atrae, render: (t0) => <E1Seabre t0={t0} /> },
      { nombre: "E2Sedilata", desde: T.atrae, hasta: T.yp, render: (t0) => <E2Sedilata t0={t0} /> },
      { nombre: "E3Belladona", desde: T.yp, hasta: T.eso, render: (t0) => <E3Belladona t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin cambiar la luz", T.pupilas, T.oscuridad, C.purpleLight],
      ["se abre", T.oscuridad, T.atrae, C.yellow],
      ["se dilata", T.atrae, T.yp, C.cyan],
      ["belladona", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.luz, T.fingirlo, T.psicologos, T.atractivas]}
  />
);
