import narracion from "../../guion/murcielagos/narracion.json";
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
  Combinan,
  Eco,
  Gancho,
  Ojos,
  Zorro,
  T,
} from "./Escenas";

export const DURACION_MURCIELAGOS_CIEGOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MurcielagosCiegos: React.FC = () => (
  <Short
    carpeta="murcielagos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicho, hasta: T.ninguna, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ojos", desde: T.ninguna, hasta: T.eco, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Eco", desde: T.eco, hasta: T.reemplaza, render: (t0) => <Eco t0={t0} /> },
      { nombre: "Combinan", desde: T.reemplaza, hasta: T.mejor2, render: (t0) => <Combinan t0={t0} /> },
      { nombre: "Zorro", desde: T.mejor2, hasta: T.murcielagos2, render: (t0) => <Zorro t0={t0} /> },
      { nombre: "Cierre", desde: T.murcielagos2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ninguna especie es ciega", T.ninguna, T.eco, C.yellow],
      ["Zorro volador: ve con poca luz", T.poca, T.murcielagos2, C.orange],
    ]}
    tics={[0.6, T.ojos, T.enormes]}
  />
);
