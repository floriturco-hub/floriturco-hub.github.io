import narracion from "../../guion/imannevera/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cara,
  Cierre,
  Gancho,
  Polos,
  Puerta,
  T,
} from "./Escenas";

export const DURACION_IMANNEVERA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ImanNevera: React.FC = () => (
  <Short
    carpeta="imannevera"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imanes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imanes, hasta: T.polo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Polos", desde: T.polo, hasta: T.concentra, render: (t0) => <Polos t0={t0} /> },
      { nombre: "Cara", desde: T.concentra, hasta: T.yp, render: (t0) => <Cara t0={t0} /> },
      { nombre: "Puerta", desde: T.yp, hasta: T.eso, render: (t0) => <Puerta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Franjas de polos", T.franjas, T.concentra, C.yellow],
      ["Tira en la puerta", T.goma, T.eso, C.purple],
    ]}
    tics={[0.6, T.franjas, T.tira]}
  />
);
