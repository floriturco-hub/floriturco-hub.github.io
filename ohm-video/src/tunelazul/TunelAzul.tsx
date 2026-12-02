import narracion from "../../guion/tunelazul/narracion.json";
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
  Cuevas,
  Gancho,
  Largo,
  Monotonia,
  Para,
  T,
} from "./Escenas";

export const DURACION_TUNEL_AZUL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TunelAzul: React.FC = () => (
  <Short
    carpeta="tunelazul"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.noruega, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.noruega, hasta: T.carretera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Largo", desde: T.carretera, hasta: T.ingenieros, render: (t0) => <Largo t0={t0} /> },
      { nombre: "Monotonia", desde: T.ingenieros, hasta: T.tres, render: (t0) => <Monotonia t0={t0} /> },
      { nombre: "Cuevas", desde: T.tres, hasta: T.para, render: (t0) => <Cuevas t0={t0} /> },
      { nombre: "Para", desde: T.para, hasta: T.eso, render: (t0) => <Para t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La monotonía da sueño", T.sueno, T.tres, C.red],
      ["Luces de amanecer cada 6 km", T.amanecer, T.para, C.cyan],
    ]}
    tics={[0.6, T.veinticuatro, T.amanecer]}
  />
);
