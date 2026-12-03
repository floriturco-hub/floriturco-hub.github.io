import narracion from "../../guion/machupicchu/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bailan,
  BajoTierra,
  Bucle,
  Cierre,
  Gancho,
  Trapecio,
  T,
} from "./Escenas";

export const DURACION_MACHUPICCHU_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MachuPicchu: React.FC = () => (
  <Short
    carpeta="machupicchu"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.terremotos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.terremotos, hasta: T.incas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Bailan", desde: T.incas, hasta: T.trapecio, render: (t0) => <Bailan t0={t0} /> },
      { nombre: "Trapecio", desde: T.trapecio, hasta: T.yp, render: (t0) => <Trapecio t0={t0} /> },
      { nombre: "BajoTierra", desde: T.yp, hasta: T.eso, render: (t0) => <BajoTierra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Encajan sin cemento", T.cemento, T.trapecio, C.yellow],
      ["Muros inclinados hacia dentro", T.muros, T.yp, C.cyan],
    ]}
    tics={[0.6, T.sitio, T.sesenta]}
  />
);
