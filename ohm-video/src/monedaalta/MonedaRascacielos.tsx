import narracion from "../../guion/monedaalta/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Caida,
  Cierre,
  Dolor,
  Gancho,
  Velocidad,
  T,
} from "./Escenas";

export const DURACION_MONEDA_ALTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MonedaRascacielos: React.FC = () => (
  <Short
    carpeta="monedaalta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.plana, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Caida", desde: T.plana, hasta: T.doleria, render: (t0) => <Caida t0={t0} /> },
      { nombre: "Dolor", desde: T.doleria, hasta: T.velocidad, render: (t0) => <Dolor t0={t0} /> },
      { nombre: "Velocidad", desde: T.velocidad, hasta: T.una2, render: (t0) => <Velocidad t0={t0} /> },
      { nombre: "Cierre", desde: T.una2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Velocidad terminal", T.terminal, T.doleria, C.yellow],
      ["~40 km/h (Bloomfield)", T.kilometros, T.una2, C.cyan],
    ]}
    tics={[0.6, T.frena, T.kilometros]}
  />
);
