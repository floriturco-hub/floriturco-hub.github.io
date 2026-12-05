import narracion from "../../guion/maseterofuerte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Noenlosbra,
  E1Elmasetero,
  E290kilos,
  E3Elcorazon,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MASETEROFUERTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MaseteroFuerte: React.FC = () => (
  <Short
    carpeta="maseterofuerte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.brazos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Noenlosbra", desde: T.brazos, hasta: T.masetero, render: (t0) => <E0Noenlosbra t0={t0} /> },
      { nombre: "E1Elmasetero", desde: T.masetero, hasta: T.muelas, render: (t0) => <E1Elmasetero t0={t0} /> },
      { nombre: "E290kilos", desde: T.muelas, hasta: T.yp, render: (t0) => <E290kilos t0={t0} /> },
      { nombre: "E3Elcorazon", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elcorazon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no en los brazos", T.brazos, T.masetero, C.purpleLight],
      ["el masetero", T.masetero, T.muelas, C.yellow],
      ["90 kilos", T.muelas, T.yp, C.cyan],
      ["el corazón", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cara, T.mejilla, T.palanca, T.cien]}
  />
);
