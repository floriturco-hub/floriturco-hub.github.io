import narracion from "../../guion/moaicaminan/narracion.json";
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
  Gancho,
  Pistas,
  Prueba,
  SinRuedas,
  T,
} from "./Escenas";

export const DURACION_MOAICAMINAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MoaiCaminan: React.FC = () => (
  <Short
    carpeta="moaicaminan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pascua, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pascua, hasta: T.ruedas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "SinRuedas", desde: T.ruedas, hasta: T.leyendas, render: (t0) => <SinRuedas t0={t0} /> },
      { nombre: "Pistas", desde: T.leyendas, hasta: T.yp, render: (t0) => <Pistas t0={t0} /> },
      { nombre: "Prueba", desde: T.yp, hasta: T.eso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin ruedas ni animales", T.ruedas, T.leyendas, C.red],
      ["Caminaban balanceados con cuerdas", T.balancearon, T.eso, C.yellow],
    ]}
    tics={[0.6, T.base, T.cien]}
  />
);
