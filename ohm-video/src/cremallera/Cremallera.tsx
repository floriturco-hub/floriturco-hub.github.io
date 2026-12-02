import narracion from "../../guion/cremallera/narracion.json";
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
  Cuna,
  Diente,
  Gancho,
  Junta,
  Ykk,
  T,
} from "./Escenas";

export const DURACION_CREMALLERA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Cremallera: React.FC = () => (
  <Short
    carpeta="cremallera"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.corredera, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.corredera, hasta: T.diente, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Diente", desde: T.diente, hasta: T.corredera2, render: (t0) => <Diente t0={t0} /> },
      { nombre: "Junta", desde: T.corredera2, hasta: T.bajarla, render: (t0) => <Junta t0={t0} /> },
      { nombre: "Cuna", desde: T.bajarla, hasta: T.empresa2, render: (t0) => <Cuna t0={t0} /> },
      { nombre: "Ykk", desde: T.empresa2, hasta: T.asi, render: (t0) => <Ykk t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Saliente + hueco", T.diente, T.corredera2, C.yellow],
      ["YKK: casi la mitad", T.ykk, T.asi, C.cyan],
    ]}
    tics={[0.6, T.junta, T.cuna]}
  />
);
