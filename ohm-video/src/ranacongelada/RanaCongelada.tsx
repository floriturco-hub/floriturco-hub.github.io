import narracion from "../../guion/ranacongelada/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Azucar,
  Bucle,
  Cierre,
  Congela,
  Cristales,
  Gancho,
  Revive,
  T,
} from "./Escenas";

export const DURACION_RANACONGELADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RanaCongelada: React.FC = () => (
  <Short
    carpeta="ranacongelada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.alaska, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.alaska, hasta: T.bosque, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Congela", desde: T.bosque, hasta: T.primavera, render: (t0) => <Congela t0={t0} /> },
      { nombre: "Revive", desde: T.primavera, hasta: T.cristales, render: (t0) => <Revive t0={t0} /> },
      { nombre: "Cristales", desde: T.cristales, hasta: T.yp, render: (t0) => <Cristales t0={t0} /> },
      { nombre: "Azucar", desde: T.yp, hasta: T.eso, render: (t0) => <Azucar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Congelada: sin latido", T.corazon, T.primavera, C.cyan],
      ["Azúcar dentro, hielo fuera", T.azucar, T.eso, C.yellow],
    ]}
    tics={[0.6, T.latir, T.azucar]}
  />
);
