import narracion from "../../guion/tunguska/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aereo,
  Arboles,
  Bucle,
  Cielo,
  Cierre,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TUNGUSKA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Tunguska: React.FC = () => (
  <Short
    carpeta="tunguska"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.novecientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.novecientos, hasta: T.tunguska, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Arboles", desde: T.tunguska, hasta: T.asteroide, render: (t0) => <Arboles t0={t0} /> },
      { nombre: "Aereo", desde: T.asteroide, hasta: T.yp, render: (t0) => <Aereo t0={t0} /> },
      { nombre: "Cielo", desde: T.yp, hasta: T.eso, render: (t0) => <Cielo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin cráter", T.apuntando, T.asteroide, C.yellow],
      ["Explosión aérea", T.asteroide, T.yp, C.orange],
    ]}
    tics={[0.6, T.apuntando, T.estallo]}
  />
);
