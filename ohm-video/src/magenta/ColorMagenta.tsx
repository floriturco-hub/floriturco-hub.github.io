import narracion from "../../guion/magenta/narracion.json";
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
  Circulo,
  Conos,
  Gancho,
  Mezcla,
  OndaLuz,
  T,
} from "./Escenas";

export const DURACION_COLOR_MAGENTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ColorMagenta: React.FC = () => (
  <Short
    carpeta="magenta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.magenta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.magenta, hasta: T.longitud, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "OndaLuz", desde: T.longitud, hasta: T.tres, render: (t0) => <OndaLuz t0={t0} /> },
      { nombre: "Conos", desde: T.tres, hasta: T.roja, render: (t0) => <Conos t0={t0} /> },
      { nombre: "Mezcla", desde: T.roja, hasta: T.circulo, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Circulo", desde: T.circulo, hasta: T.este, render: (t0) => <Circulo t0={t0} /> },
      { nombre: "Cierre", desde: T.este, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Rojo + azul, sin verde = magenta", T.magenta2, T.circulo, C.purpleLight],
      ["Solo existe en tu cerebro", T.ninguna, T.este, C.yellow],
    ]}
    tics={[0.6, T.existe, T.inventa]}
  />
);
