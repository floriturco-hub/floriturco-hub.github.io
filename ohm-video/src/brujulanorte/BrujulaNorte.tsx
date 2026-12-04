import narracion from "../../guion/brujulanorte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aguja,
  Bucle,
  Cierre,
  Gancho,
  Iman,
  Opuestos,
  Siberia,
  T,
} from "./Escenas";

export const DURACION_BRUJULANORTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BrujulaNorte: React.FC = () => (
  <Short
    carpeta="brujulanorte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pilas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pilas, hasta: T.funciona, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Iman", desde: T.funciona, hasta: T.libre, render: (t0) => <Iman t0={t0} /> },
      { nombre: "Aguja", desde: T.libre, hasta: T.avanzaba, render: (t0) => <Aguja t0={t0} /> },
      { nombre: "Siberia", desde: T.avanzaba, hasta: T.yp, render: (t0) => <Siberia t0={t0} /> },
      { nombre: "Opuestos", desde: T.yp, hasta: T.eso, render: (t0) => <Opuestos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin pilas ni señal", T.pilas, T.funciona, C.cyan],
      ["un imán gigante", T.funciona, T.libre, C.orange],
      ["se alinea", T.libre, T.avanzaba, C.yellow],
      ["el polo se mueve", T.avanzaba, T.yp, C.red],
      ["norte = sur magnético", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.aguja, T.gigante, T.alinea, T.cincuenta, T.artico]}
  />
);
