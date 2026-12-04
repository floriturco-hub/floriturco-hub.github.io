import narracion from "../../guion/manilegumbre/narracion.json";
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
  Entierra,
  Gancho,
  Legumbre,
  Tierra,
  T,
} from "./Escenas";

export const DURACION_MANILEGUMBRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ManiLegumbre: React.FC = () => (
  <Short
    carpeta="manilegumbre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.comemos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.comemos, hasta: T.legumbre, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Legumbre", desde: T.legumbre, hasta: T.diferencia, render: (t0) => <Legumbre t0={t0} /> },
      { nombre: "Tierra", desde: T.diferencia, hasta: T.yp, render: (t0) => <Tierra t0={t0} /> },
      { nombre: "Entierra", desde: T.yp, hasta: T.eso, render: (t0) => <Entierra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es fruto seco", T.comemos, T.legumbre, C.orange],
      ["una legumbre", T.legumbre, T.diferencia, C.yellow],
      ["bajo tierra", T.diferencia, T.yp, C.orange],
      ["la flor se entierra", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.almendras, T.lenteja, T.maduran, T.forma]}
  />
);
