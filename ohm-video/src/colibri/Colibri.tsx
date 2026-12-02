import narracion from "../../guion/colibri/narracion.json";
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
  Energia,
  FlorAtras,
  Gancho,
  Noche,
  Normal,
  Ocho,
  T,
} from "./Escenas";

export const DURACION_COLIBRI_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Colibri: React.FC = () => (
  <Short
    carpeta="colibri"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colibri, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.colibri, hasta: T.mayoria, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Normal", desde: T.mayoria, hasta: T.hombro, render: (t0) => <Normal t0={t0} /> },
      { nombre: "Ocho", desde: T.hombro, hasta: T.cincuenta, render: (t0) => <Ocho t0={t0} /> },
      { nombre: "FlorAtras", desde: T.cincuenta, hasta: T.energia, render: (t0) => <FlorAtras t0={t0} /> },
      { nombre: "Energia", desde: T.energia, hasta: T.noche2, render: (t0) => <Energia t0={t0} /> },
      { nombre: "Noche", desde: T.noche2, hasta: T.asi, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Alas en forma de ocho", T.volver, T.cincuenta, C.yellow],
      ["De noche, casi se apaga", T.minimo, T.asi, C.cyan],
    ]}
    tics={[0.6, T.ocho, T.minimo]}
  />
);
