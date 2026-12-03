import narracion from "../../guion/atrapamoscas/narracion.json";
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
  Lugar,
  Pelitos,
  Salto,
  T,
} from "./Escenas";

export const DURACION_ATRAPAMOSCAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Atrapamoscas: React.FC = () => (
  <Short
    carpeta="atrapamoscas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.venus, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.venus, hasta: T.pelitos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pelitos", desde: T.pelitos, hasta: T.hojas, render: (t0) => <Pelitos t0={t0} /> },
      { nombre: "Salto", desde: T.hojas, hasta: T.yp, render: (t0) => <Salto t0={t0} /> },
      { nombre: "Lugar", desde: T.yp, hasta: T.eso, render: (t0) => <Lugar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cuenta los toques", T.insecto, T.golpe, C.yellow],
      ["Solo en Carolina del Norte", T.pantanos, T.eso, C.cyan],
    ]}
    tics={[0.6, T.decima, T.golpe, T.pantanos]}
  />
);
