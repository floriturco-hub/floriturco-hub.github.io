import narracion from "../../guion/velcro/narracion.json";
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
  Enganchan,
  Gancho,
  Partes,
  Paseo,
  Ruido,
  T,
} from "./Escenas";

export const DURACION_VELCRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Velcro: React.FC = () => (
  <Short
    carpeta="velcro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.juntas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.juntas, hasta: T.pegamento, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Partes", desde: T.pegamento, hasta: T.presionarlas, render: (t0) => <Partes t0={t0} /> },
      { nombre: "Enganchan", desde: T.presionarlas, hasta: T.tirar, render: (t0) => <Enganchan t0={t0} /> },
      { nombre: "Ruido", desde: T.tirar, hasta: T.paseo2, render: (t0) => <Ruido t0={t0} /> },
      { nombre: "Paseo", desde: T.paseo2, hasta: T.asi, render: (t0) => <Paseo t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ganchos + lazos, sin pegamento", T.ganchitos, T.presionarlas, C.cyan],
      ["1941: inspirado en los cadillos", T.cadillos, T.asi, C.yellow],
    ]}
    tics={[0.6, T.ruido, T.copio]}
  />
);
