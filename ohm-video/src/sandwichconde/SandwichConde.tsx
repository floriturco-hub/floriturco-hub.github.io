import narracion from "../../guion/sandwichconde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Entredospa,
  E1Elconde,
  E2Sinsoltarl,
  E3Islassandw,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SANDWICHCONDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SandwichConde: React.FC = () => (
  <Short
    carpeta="sandwichconde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.simples, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Entredospa", desde: T.simples, hasta: T.montagu, render: (t0) => <E0Entredospa t0={t0} /> },
      { nombre: "E1Elconde", desde: T.montagu, hasta: T.juego, render: (t0) => <E1Elconde t0={t0} /> },
      { nombre: "E2Sinsoltarl", desde: T.juego, hasta: T.yp, render: (t0) => <E2Sinsoltarl t0={t0} /> },
      { nombre: "E3Islassandw", desde: T.yp, hasta: T.eso, render: (t0) => <E3Islassandw t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["entre dos panes", T.simples, T.montagu, C.purpleLight],
      ["el conde", T.montagu, T.juego, C.yellow],
      ["sin soltar las cartas", T.juego, T.yp, C.cyan],
      ["islas Sandwich", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.panes, T.dieciocho, T.escritorio, T.hawai]}
  />
);
