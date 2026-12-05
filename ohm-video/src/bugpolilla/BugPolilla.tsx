import narracion from "../../guion/bugpolilla/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unbicho,
  E1Lapolilla,
  E2Elcuaderno,
  E3Elmuseo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_BUGPOLILLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BugPolilla: React.FC = () => (
  <Short
    carpeta="bugpolilla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ingles, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unbicho", desde: T.ingles, hasta: T.cuarenta, render: (t0) => <E0Unbicho t0={t0} /> },
      { nombre: "E1Lapolilla", desde: T.cuarenta, hasta: T.cinta, render: (t0) => <E1Lapolilla t0={t0} /> },
      { nombre: "E2Elcuaderno", desde: T.cinta, hasta: T.yp, render: (t0) => <E2Elcuaderno t0={t0} /> },
      { nombre: "E3Elmuseo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elmuseo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un bicho", T.ingles, T.cuarenta, C.purpleLight],
      ["la polilla", T.cuarenta, T.cinta, C.yellow],
      ["el cuaderno", T.cinta, T.yp, C.cyan],
      ["el museo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.bicho, T.rele, T.edison, T.washington]}
  />
);
