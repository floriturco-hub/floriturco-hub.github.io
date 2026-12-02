import narracion from "../../guion/manchacafe/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Arrastre,
  Bucle,
  Cierre,
  Efecto,
  Evapora,
  Evitar,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MANCHA_CAFE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ManchaCafe: React.FC = () => (
  <Short
    carpeta="manchacafe"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.seca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.seca, hasta: T.mientras, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Evapora", desde: T.mientras, hasta: T.corriente, render: (t0) => <Evapora t0={t0} /> },
      { nombre: "Arrastre", desde: T.corriente, hasta: T.llama, render: (t0) => <Arrastre t0={t0} /> },
      { nombre: "Efecto", desde: T.llama, hasta: T.como2, render: (t0) => <Efecto t0={t0} /> },
      { nombre: "Evitar", desde: T.como2, hasta: T.eso, render: (t0) => <Evitar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Borde anclado + evaporación", T.pegado, T.corriente, C.yellow],
      ["Efecto anillo de café", T.llama, T.como2, C.cyan],
    ]}
    tics={[0.6, T.fluye, T.pareja]}
  />
);
