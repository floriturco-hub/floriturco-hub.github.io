import narracion from "../../guion/eclipse2027/narracion.json";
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
  Donde,
  Ecuador,
  Gancho,
  Normal,
  Razones,
  T,
} from "./Escenas";

export const DURACION_ECLIPSE2027_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Eclipse2027: React.FC = () => (
  <Short
    carpeta="eclipse2027"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.agosto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.agosto, hasta: T.total, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Normal", desde: T.total, hasta: T.este, render: (t0) => <Normal t0={t0} /> },
      { nombre: "Razones", desde: T.este, hasta: T.sombra, render: (t0) => <Razones t0={t0} /> },
      { nombre: "Ecuador", desde: T.sombra, hasta: T.yd, render: (t0) => <Ecuador t0={t0} /> },
      { nombre: "Donde", desde: T.yd, hasta: T.eso, render: (t0) => <Donde t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sol pequeño, Luna grande", T.grande, T.sombra, C.yellow],
      ["6 min 23 s en Luxor", T.veintitres, T.eso, C.cyan],
    ]}
    tics={[0.6, T.noche, T.veintitres]}
  />
);
