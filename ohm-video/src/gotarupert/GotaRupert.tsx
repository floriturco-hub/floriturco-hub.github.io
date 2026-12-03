import narracion from "../../guion/gotarupert/narracion.json";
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
  Fabricacion,
  Gancho,
  Tension,
  Velocidad,
  T,
} from "./Escenas";

export const DURACION_GOTARUPERT_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GotaRupert: React.FC = () => (
  <Short
    carpeta="gotarupert"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gota, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.gota, hasta: T.lagrima, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Fabricacion", desde: T.lagrima, hasta: T.centro, render: (t0) => <Fabricacion t0={t0} /> },
      { nombre: "Tension", desde: T.centro, hasta: T.grieta, render: (t0) => <Tension t0={t0} /> },
      { nombre: "Velocidad", desde: T.grieta, hasta: T.eso, render: (t0) => <Velocidad t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Temple térmico", T.lagrima, T.centro, C.orange],
      ["Tensión interna", T.encoge, T.grieta, C.red],
    ]}
    tics={[0.6, T.endurece, T.irrompible, T.quinientos]}
  />
);
