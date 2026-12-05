import narracion from "../../guion/ledblanco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unsolocolo,
  E1Unchip,
  E2Azulamaril,
  E3Elnobel,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LEDBLANCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LedBlanco: React.FC = () => (
  <Short
    carpeta="ledblanco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.color, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unsolocolo", desde: T.color, hasta: T.chip, render: (t0) => <E0Unsolocolo t0={t0} /> },
      { nombre: "E1Unchip", desde: T.chip, hasta: T.azul, render: (t0) => <E1Unchip t0={t0} /> },
      { nombre: "E2Azulamaril", desde: T.azul, hasta: T.yp, render: (t0) => <E2Azulamaril t0={t0} /> },
      { nombre: "E3Elnobel", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elnobel t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un solo color", T.color, T.chip, C.purpleLight],
      ["un chip", T.chip, T.azul, C.yellow],
      ["azul + amarillo", T.azul, T.yp, C.cyan],
      ["el Nobel", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.directamente, T.material, T.ochenta, T.treinta]}
  />
);
