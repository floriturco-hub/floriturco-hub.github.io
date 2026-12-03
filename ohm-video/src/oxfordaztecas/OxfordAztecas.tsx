import narracion from "../../guion/oxfordaztecas/narracion.json";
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
  Empresa,
  Fechas,
  Gancho,
  Imperio,
  T,
} from "./Escenas";

export const DURACION_OXFORDAZTECAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OxfordAztecas: React.FC = () => (
  <Short
    carpeta="oxfordaztecas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.universidad, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.universidad, hasta: T.ensenaba, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Fechas", desde: T.ensenaba, hasta: T.formo, render: (t0) => <Fechas t0={t0} /> },
      { nombre: "Imperio", desde: T.formo, hasta: T.yp, render: (t0) => <Imperio t0={t0} /> },
      { nombre: "Empresa", desde: T.yp, hasta: T.eso, render: (t0) => <Empresa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["1096 vs 1325", T.ensenaba, T.formo, C.orange],
      ["Kongō Gumi", T.kongo, T.eso, C.yellow],
    ]}
    tics={[0.6, T.tenochtitlan, T.quinientos]}
  />
);
