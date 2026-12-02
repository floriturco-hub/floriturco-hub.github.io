import narracion from "../../guion/balaaire/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  AnoNuevo,
  Bucle,
  Cierre,
  Gancho,
  Inclinada,
  Sube,
  Vertical,
  T,
} from "./Escenas";

export const DURACION_BALA_AIRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BalaAire: React.FC = () => (
  <Short
    carpeta="balaaire"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vuelve, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.vuelve, hasta: T.disparada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sube", desde: T.disparada, hasta: T.vertical, render: (t0) => <Sube t0={t0} /> },
      { nombre: "Vertical", desde: T.vertical, hasta: T.pero, render: (t0) => <Vertical t0={t0} /> },
      { nombre: "Inclinada", desde: T.pero, hasta: T.por, render: (t0) => <Inclinada t0={t0} /> },
      { nombre: "AnoNuevo", desde: T.por, hasta: T.siempre, render: (t0) => <AnoNuevo t0={t0} /> },
      { nombre: "Cierre", desde: T.siempre, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sube más de 1 km", T.sube, T.caer, C.cyan],
      ["Cae de punta", T.punta, T.por, C.orange],
    ]}
    tics={[0.6, T.disparada, T.inclinada, T.heridos]}
  />
);
