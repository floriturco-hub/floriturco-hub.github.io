import narracion from "../../guion/okorigen/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lamasusada,
  E1Unabroma,
  E2Sobrevivio,
  E3Oldkinderh,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OKORIGEN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OkOrigen: React.FC = () => (
  <Short
    carpeta="okorigen"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.planeta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lamasusada", desde: T.planeta, hasta: T.boston, render: (t0) => <E0Lamasusada t0={t0} /> },
      { nombre: "E1Unabroma", desde: T.boston, hasta: T.desaparecieron, render: (t0) => <E1Unabroma t0={t0} /> },
      { nombre: "E2Sobrevivio", desde: T.desaparecieron, hasta: T.yp, render: (t0) => <E2Sobrevivio t0={t0} /> },
      { nombre: "E3Oldkinderh", desde: T.yp, hasta: T.eso, render: (t0) => <E3Oldkinderh t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la más usada", T.planeta, T.boston, C.purpleLight],
      ["una broma", T.boston, T.desaparecieron, C.yellow],
      ["sobrevivió", T.desaparecieron, T.yp, C.cyan],
      ["Old Kinderhook", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.idiomas, T.correcto, T.linguista, T.lema]}
  />
);
