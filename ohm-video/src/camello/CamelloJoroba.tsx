import narracion from "../../guion/camello/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Ahorra,
  Bebe,
  Bucle,
  Cierre,
  Encoge,
  Gancho,
  Grasa,
  T,
} from "./Escenas";

export const DURACION_CAMELLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CamelloJoroba: React.FC = () => (
  <Short
    carpeta="camello"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mucha, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mucha, hasta: T.grasa, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Grasa", desde: T.grasa, hasta: T.comida, render: (t0) => <Grasa t0={t0} /> },
      { nombre: "Encoge", desde: T.comida, hasta: T.ahorra, render: (t0) => <Encoge t0={t0} /> },
      { nombre: "Ahorra", desde: T.ahorra, hasta: T.cuanta, render: (t0) => <Ahorra t0={t0} /> },
      { nombre: "Bebe", desde: T.cuanta, hasta: T.la2, render: (t0) => <Bebe t0={t0} /> },
      { nombre: "Cierre", desde: T.la2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Joroba = grasa", T.grasa, T.comida, C.yellow],
      ["100 L en 10 min", T.litros, T.la2, C.cyan],
    ]}
    tics={[0.6, T.grasa, T.litros]}
  />
);
