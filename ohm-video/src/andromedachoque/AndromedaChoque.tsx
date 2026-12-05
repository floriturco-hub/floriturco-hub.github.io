import narracion from "../../guion/andromedachoque/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unavecina,
  E1Andromeda,
  E2Elchoque,
  E3Pasandelar,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ANDROMEDACHOQUE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AndromedaChoque: React.FC = () => (
  <Short
    carpeta="andromedachoque"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vecina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unavecina", desde: T.vecina, hasta: T.andromeda, render: (t0) => <E0Unavecina t0={t0} /> },
      { nombre: "E1Andromeda", desde: T.andromeda, hasta: T.quinientos, render: (t0) => <E1Andromeda t0={t0} /> },
      { nombre: "E2Elchoque", desde: T.quinientos, hasta: T.yp, render: (t0) => <E2Elchoque t0={t0} /> },
      { nombre: "E3Pasandelar", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pasandelar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una vecina", T.vecina, T.andromeda, C.purpleLight],
      ["Andrómeda", T.andromeda, T.quinientos, C.yellow],
      ["el choque", T.quinientos, T.yp, C.cyan],
      ["pasan de largo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cuatrocientos, T.simple, T.cincuenta, T.enjambres]}
  />
);
