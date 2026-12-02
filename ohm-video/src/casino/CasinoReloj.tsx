import narracion from "../../guion/casino/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  AlfombraTruco,
  Busca,
  Cierre,
  Gancho,
  Laberinto,
  SinReloj,
  T,
} from "./Escenas";

export const DURACION_CASINO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CasinoReloj: React.FC = () => (
  <Short
    carpeta="casino"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.busca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Busca", desde: T.busca, hasta: T.tradicionales, render: (t0) => <Busca t0={t0} /> },
      { nombre: "SinReloj", desde: T.tradicionales, hasta: T.luz, render: (t0) => <SinReloj t0={t0} /> },
      { nombre: "Laberinto", desde: T.luz, hasta: T.alfombra2, render: (t0) => <Laberinto t0={t0} /> },
      { nombre: "AlfombraTruco", desde: T.alfombra2, hasta: T.eso, render: (t0) => <AlfombraTruco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin relojes ni ventanas", T.tradicionales, T.luz, C.yellow],
      ["Alfombra recargada", T.recargada, T.eso, C.cyan],
    ]}
    tics={[0.6, T.tradicionales, T.alfombra2]}
  />
);
