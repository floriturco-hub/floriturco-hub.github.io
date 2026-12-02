import narracion from "../../guion/hambre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Azucar,
  Bucle,
  Cerebro,
  Cierre,
  Estudio,
  Gancho,
  Humor,
  T,
} from "./Escenas";

export const DURACION_HAMBRE_ENOJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HambreEnojo: React.FC = () => (
  <Short
    carpeta="hambre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.horas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.horas, hasta: T.azucar, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Azucar", desde: T.azucar, hasta: T.alerta, render: (t0) => <Azucar t0={t0} /> },
      { nombre: "Humor", desde: T.alerta, hasta: T.cerebro, render: (t0) => <Humor t0={t0} /> },
      { nombre: "Cerebro", desde: T.cerebro, hasta: T.estudio2, render: (t0) => <Cerebro t0={t0} /> },
      { nombre: "Estudio", desde: T.estudio2, hasta: T.eso, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Hormonas del estrés", T.cortisol, T.alerta, C.orange],
      ["Con hambre, más irritable", T.irritables, T.eso, C.red],
    ]}
    tics={[0.6, T.humor, T.irritables]}
  />
);
