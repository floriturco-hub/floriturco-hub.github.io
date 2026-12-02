import narracion from "../../guion/estaciones/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Ecuador,
  Gancho,
  Inclinada,
  Lluvia,
  Pisos,
  T,
} from "./Escenas";

export const DURACION_ESTACIONES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstacionesColombia: React.FC = () => (
  <Short
    carpeta="estaciones"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ni, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ni, hasta: T.las, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Inclinada", desde: T.las, hasta: T.pero, render: (t0) => <Inclinada t0={t0} /> },
      { nombre: "Ecuador", desde: T.pero, hasta: T.no, render: (t0) => <Ecuador t0={t0} /> },
      { nombre: "Lluvia", desde: T.no, hasta: T.y, render: (t0) => <Lluvia t0={t0} /> },
      { nombre: "Pisos", desde: T.y, hasta: T.fin, render: (t0) => <Pisos t0={t0} /> },
    ]}
    etiquetas={[
      ["Eje inclinado 23,4°", T.inclinada, T.pero, C.cyan],
      ["Pisos térmicos", T.pisos, T.fin, C.yellow],
    ]}
    tics={[0.6, T.pero, T.altura]}
  />
);
