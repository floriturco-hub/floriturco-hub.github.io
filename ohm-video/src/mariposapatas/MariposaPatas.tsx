import narracion from "../../guion/mariposapatas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Antesdepro,
  E1Gustoenlas,
  E2Latrompa,
  E3Eltamboril,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MARIPOSAPATAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MariposaPatas: React.FC = () => (
  <Short
    carpeta="mariposapatas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.posa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Antesdepro", desde: T.posa, hasta: T.receptores, render: (t0) => <E0Antesdepro t0={t0} /> },
      { nombre: "E1Gustoenlas", desde: T.receptores, hasta: T.desenrollan, render: (t0) => <E1Gustoenlas t0={t0} /> },
      { nombre: "E2Latrompa", desde: T.desenrollan, hasta: T.yp, render: (t0) => <E2Latrompa t0={t0} /> },
      { nombre: "E3Eltamboril", desde: T.yp, hasta: T.eso, render: (t0) => <E3Eltamboril t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["antes de probar", T.posa, T.receptores, C.purpleLight],
      ["gusto en las patas", T.receptores, T.desenrollan, C.yellow],
      ["la trompa", T.desenrollan, T.yp, C.cyan],
      ["el tamborileo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.dulce, T.azucares, T.rapida, T.orugas]}
  />
);
