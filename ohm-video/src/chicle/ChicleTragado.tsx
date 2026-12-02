import narracion from "../../guion/chicle/narracion.json";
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
  Dias,
  Empuja,
  Gancho,
  Goma,
  Raros,
  Sale,
  T,
} from "./Escenas";

export const DURACION_CHICLE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ChicleTragado: React.FC = () => (
  <Short
    carpeta="chicle"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nino, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nino, hasta: T.base, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Goma", desde: T.base, hasta: T.intestino, render: (t0) => <Goma t0={t0} /> },
      { nombre: "Empuja", desde: T.intestino, hasta: T.sale, render: (t0) => <Empuja t0={t0} /> },
      { nombre: "Sale", desde: T.sale, hasta: T.raros, render: (t0) => <Sale t0={t0} /> },
      { nombre: "Raros", desde: T.raros, hasta: T.cuanto, render: (t0) => <Raros t0={t0} /> },
      { nombre: "Dias", desde: T.cuanto, hasta: T.tragar2, render: (t0) => <Dias t0={t0} /> },
      { nombre: "Cierre", desde: T.tragar2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Goma base indigerible", T.goma, T.intestino, C.yellow],
      ["Sale en unos días", T.dias, T.tragar2, C.cyan],
    ]}
    tics={[0.6, T.empujan, T.bola]}
  />
);
