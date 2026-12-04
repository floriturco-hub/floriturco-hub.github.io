import narracion from "../../guion/salhielo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  BajoCero,
  Bucle,
  Cero,
  Cierre,
  Desorden,
  Gancho,
  Helado,
  T,
} from "./Escenas";

export const DURACION_SALHIELO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalHielo: React.FC = () => (
  <Short
    carpeta="salhielo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.paises, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.paises, hasta: T.pura, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cero", desde: T.pura, hasta: T.particulas, render: (t0) => <Cero t0={t0} /> },
      { nombre: "Desorden", desde: T.particulas, hasta: T.necesita, render: (t0) => <Desorden t0={t0} /> },
      { nombre: "BajoCero", desde: T.necesita, hasta: T.yp, render: (t0) => <BajoCero t0={t0} /> },
      { nombre: "Helado", desde: T.yp, hasta: T.eso, render: (t0) => <Helado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sal en las calles", T.paises, T.pura, C.cyan],
      ["0 °C", T.pura, T.particulas, C.cyan],
      ["la sal estorba", T.particulas, T.necesita, C.yellow],
      ["líquida bajo cero", T.necesita, T.yp, C.orange],
      ["helado casero", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.calles, T.congela, T.ordenarse, T.varios, T.crema]}
  />
);
