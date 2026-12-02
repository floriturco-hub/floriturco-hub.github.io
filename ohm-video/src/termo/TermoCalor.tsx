import narracion from "../../guion/termo/narracion.json";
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
  Dewar,
  Espejos,
  Formas,
  Gancho,
  Naves,
  Vacio,
  T,
} from "./Escenas";

export const DURACION_TERMO_CALOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TermoCalor: React.FC = () => (
  <Short
    carpeta="termo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cafe, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cafe, hasta: T.tres, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Formas", desde: T.tres, hasta: T.bloquea, render: (t0) => <Formas t0={t0} /> },
      { nombre: "Vacio", desde: T.bloquea, hasta: T.espejos, render: (t0) => <Vacio t0={t0} /> },
      { nombre: "Espejos", desde: T.espejos, hasta: T.invento, render: (t0) => <Espejos t0={t0} /> },
      { nombre: "Dewar", desde: T.invento, hasta: T.naves2, render: (t0) => <Dewar t0={t0} /> },
      { nombre: "Naves", desde: T.naves2, hasta: T.asi, render: (t0) => <Naves t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Vacío: el calor no pasa", T.vacio, T.espejos, C.cyan],
      ["El mismo truco que las naves", T.mantas, T.asi, C.yellow],
    ]}
    tics={[0.6, T.vacio, T.mantas]}
  />
);
