import narracion from "../../guion/spamnombre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unalata,
  E1Montypytho,
  E2Losvikingo,
  E3Elprimero,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SPAMNOMBRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SpamNombre: React.FC = () => (
  <Short
    carpeta="spamnombre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.correo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unalata", desde: T.correo, hasta: T.marca, render: (t0) => <E0Unalata t0={t0} /> },
      { nombre: "E1Montypytho", desde: T.marca, hasta: T.vikingos, render: (t0) => <E1Montypytho t0={t0} /> },
      { nombre: "E2Losvikingo", desde: T.vikingos, hasta: T.yp, render: (t0) => <E2Losvikingo t0={t0} /> },
      { nombre: "E3Elprimero", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elprimero t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una lata", T.correo, T.marca, C.purpleLight],
      ["Monty Python", T.marca, T.vikingos, C.yellow],
      ["los vikingos", T.vikingos, T.yp, C.cyan],
      ["el primero", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.lata, T.restaurante, T.repetidos, T.cuatrocientas]}
  />
);
