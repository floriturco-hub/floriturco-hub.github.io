import narracion from "../../guion/mieleterna/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Antigua,
  Bucle,
  Cierre,
  Cristales,
  Defensas,
  Gancho,
  Seca,
  T,
} from "./Escenas";

export const DURACION_MIELETERNA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MielEterna: React.FC = () => (
  <Short
    carpeta="mieleterna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.frasco, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.frasco, hasta: T.agua, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Seca", desde: T.agua, hasta: T.acida, render: (t0) => <Seca t0={t0} /> },
      { nombre: "Defensas", desde: T.acida, hasta: T.cristales, render: (t0) => <Defensas t0={t0} /> },
      { nombre: "Cristales", desde: T.cristales, hasta: T.yp, render: (t0) => <Cristales t0={t0} /> },
      { nombre: "Antigua", desde: T.yp, hasta: T.eso, render: (t0) => <Antigua t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["décadas sin dañarse", T.frasco, T.agua, C.yellow],
      ["una trampa seca", T.agua, T.acida, C.orange],
      ["ácida y desinfectante", T.acida, T.cristales, C.cyan],
      ["cristalizada no es dañada", T.cristales, T.yp, C.purple],
      ["la miel más antigua", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.decadas, T.seca, T.oxigenada, T.calienta, T.quinientos]}
  />
);
