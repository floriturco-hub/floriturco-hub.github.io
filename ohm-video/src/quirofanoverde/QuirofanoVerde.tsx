import narracion from "../../guion/quirofanoverde/narracion.json";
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
  Fantasma,
  Gancho,
  Prueba,
  Rojo,
  T,
} from "./Escenas";

export const DURACION_QUIROFANOVERDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const QuirofanoVerde: React.FC = () => (
  <Short
    carpeta="quirofanoverde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cirujanos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cirujanos, hasta: T.siglo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rojo", desde: T.siglo, hasta: T.blanco, render: (t0) => <Rojo t0={t0} /> },
      { nombre: "Fantasma", desde: T.blanco, hasta: T.yp, render: (t0) => <Fantasma t0={t0} /> },
      { nombre: "Prueba", desde: T.yp, hasta: T.eso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Las células del rojo se cansan", T.cansan, T.blanco, C.yellow],
      ["El verde, opuesto al rojo", T.opuestos, T.yp, C.cyan],
    ]}
    tics={[0.6, T.fantasma, T.fantasma2]}
  />
);
