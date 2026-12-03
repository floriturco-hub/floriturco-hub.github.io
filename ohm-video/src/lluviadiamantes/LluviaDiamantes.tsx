import narracion from "../../guion/lluviadiamantes/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capas,
  Cierre,
  Diamantes,
  Gancho,
  Laser,
  T,
} from "./Escenas";

export const DURACION_LLUVIADIAMANTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LluviaDiamantes: React.FC = () => (
  <Short
    carpeta="lluviadiamantes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.neptuno, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.neptuno, hasta: T.nubes, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Capas", desde: T.nubes, hasta: T.carbono, render: (t0) => <Capas t0={t0} /> },
      { nombre: "Diamantes", desde: T.carbono, hasta: T.yp, render: (t0) => <Diamantes t0={t0} /> },
      { nombre: "Laser", desde: T.yp, hasta: T.eso, render: (t0) => <Laser t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El carbono se vuelve diamante", T.carbono, T.hunden, C.cyan],
      ["Diamantes de laboratorio", T.laseres, T.eso, C.yellow],
    ]}
    tics={[0.6, T.nubes, T.diamante, T.laseres]}
  />
);
