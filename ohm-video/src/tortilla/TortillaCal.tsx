import narracion from "../../guion/tortilla/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cal,
  Cierre,
  Europa,
  Gancho,
  Nixta,
  Pelagra,
  Siglos,
  T,
} from "./Escenas";

export const DURACION_TORTILLA_CAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TortillaCal: React.FC = () => (
  <Short
    carpeta="tortilla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mexico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mexico, hasta: T.ese, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nixta", desde: T.ese, hasta: T.la, render: (t0) => <Nixta t0={t0} /> },
      { nombre: "Cal", desde: T.la, hasta: T.cuando, render: (t0) => <Cal t0={t0} /> },
      { nombre: "Europa", desde: T.cuando, hasta: T.regiones, render: (t0) => <Europa t0={t0} /> },
      { nombre: "Pelagra", desde: T.regiones, hasta: T.durante, render: (t0) => <Pelagra t0={t0} /> },
      { nombre: "Siglos", desde: T.durante, hasta: T.eso, render: (t0) => <Siglos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Nixtamalización", T.nixtamalizacion, T.la, C.yellow],
      ["Niacina = vitamina B3", T.libera, T.cuando, C.cyan],
    ]}
    tics={[0.6, T.libera, T.pelagra]}
  />
);
