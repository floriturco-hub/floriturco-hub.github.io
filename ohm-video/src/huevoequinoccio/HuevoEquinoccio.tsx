import narracion from "../../guion/huevoequinoccio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cascara,
  Cierre,
  Gancho,
  Mito,
  Sol,
  Tradicion,
  T,
} from "./Escenas";

export const DURACION_HUEVOEQUINOCCIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuevoEquinoccio: React.FC = () => (
  <Short
    carpeta="huevoequinoccio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.mito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.mito, hasta: T.pero, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Sol", desde: T.pero, hasta: T.truco, render: (t0) => <Sol t0={t0} /> },
      { nombre: "Cascara", desde: T.truco, hasta: T.ytrad, render: (t0) => <Cascara t0={t0} /> },
      { nombre: "Tradicion", desde: T.ytrad, hasta: T.eso, render: (t0) => <Tradicion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La cáscara tiene bultos: un trípode", T.tripode, T.paciencia, C.cyan],
      ["Tradición china de primavera", T.suerte, T.m1945, C.yellow],
    ]}
    tics={[0.6, T.cualquier, T.m1945]}
  />
);
