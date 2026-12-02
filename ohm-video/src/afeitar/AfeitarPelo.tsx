import narracion from "../../guion/afeitar/narracion.json";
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
  Foliculo,
  Gancho,
  Punta,
  Raiz,
  Sol,
  T,
} from "./Escenas";

export const DURACION_AFEITAR_PELO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AfeitarPelo: React.FC = () => (
  <Short
    carpeta="afeitar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.creen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.creen, hasta: T.foliculo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Foliculo", desde: T.foliculo, hasta: T.raiz, render: (t0) => <Foliculo t0={t0} /> },
      { nombre: "Raiz", desde: T.raiz, hasta: T.entonces, render: (t0) => <Raiz t0={t0} /> },
      { nombre: "Punta", desde: T.entonces, hasta: T.oscuro2, render: (t0) => <Punta t0={t0} /> },
      { nombre: "Sol", desde: T.oscuro2, hasta: T.afeitarte, render: (t0) => <Sol t0={t0} /> },
      { nombre: "Cierre", desde: T.afeitarte, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La cuchilla no toca la raíz", T.raiz, T.entonces, C.yellow],
      ["Borde romo: raspa", T.raspa, T.oscuro2, C.yellow],
    ]}
    tics={[0.6, T.estudio, T.raspa]}
  />
);
