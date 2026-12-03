import narracion from "../../guion/aceitesalta/narracion.json";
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
  Fuego,
  Gancho,
  Hunde,
  Vapor,
  T,
} from "./Escenas";

export const DURACION_ACEITESALTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AceiteSalta: React.FC = () => (
  <Short
    carpeta="aceitesalta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gota, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.gota, hasta: T.ochenta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hunde", desde: T.ochenta, hasta: T.fondo, render: (t0) => <Hunde t0={t0} /> },
      { nombre: "Vapor", desde: T.fondo, hasta: T.yp, render: (t0) => <Vapor t0={t0} /> },
      { nombre: "Fuego", desde: T.yp, hasta: T.eso, render: (t0) => <Fuego t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Vapor ×1.700", T.vapor, T.yp, C.yellow],
      ["Tapa la olla", T.tapa, T.eso, C.cyan],
    ]}
    tics={[0.6, T.lanza, T.tapa]}
  />
);
