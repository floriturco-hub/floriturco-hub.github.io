import narracion from "../../guion/manosfrias/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Heladas,
  E1Guardarcal,
  E2Seenfrian,
  E3Lasmujeres,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MANOSFRIAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ManosFrias: React.FC = () => (
  <Short
    carpeta="manosfrias"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dedos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Heladas", desde: T.dedos, hasta: T.calor, render: (t0) => <E0Heladas t0={t0} /> },
      { nombre: "E1Guardarcal", desde: T.calor, hasta: T.superficie, render: (t0) => <E1Guardarcal t0={t0} /> },
      { nombre: "E2Seenfrian", desde: T.superficie, hasta: T.yp, render: (t0) => <E2Seenfrian t0={t0} /> },
      { nombre: "E3Lasmujeres", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lasmujeres t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["heladas", T.dedos, T.calor, C.purpleLight],
      ["guardar calor", T.calor, T.superficie, C.yellow],
      ["se enfrían", T.superficie, T.yp, C.cyan],
      ["las mujeres", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hielo, T.pecho, T.huir, T.hormonas]}
  />
);
