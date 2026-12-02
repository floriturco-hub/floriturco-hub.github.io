import narracion from "../../guion/glutamato/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Carta,
  Ciegas,
  Cierre,
  Gancho,
  Ikeda,
  Umami,
  T,
} from "./Escenas";

export const DURACION_GLUTAMATO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Glutamato: React.FC = () => (
  <Short
    carpeta="glutamato"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mucha, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mucha, hasta: T.monosodico, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ikeda", desde: T.monosodico, hasta: T.umami, render: (t0) => <Ikeda t0={t0} /> },
      { nombre: "Umami", desde: T.umami, hasta: T.ciegas, render: (t0) => <Umami t0={t0} /> },
      { nombre: "Ciegas", desde: T.ciegas, hasta: T.mito2, render: (t0) => <Ciegas t0={t0} /> },
      { nombre: "Carta", desde: T.mito2, hasta: T.asi, render: (t0) => <Carta t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Umami, el quinto sabor", T.umami, T.ciegas, C.yellow],
      ["Carta de 1968", T.medico, T.asi, C.cyan],
    ]}
    tics={[0.6, T.ikeda, T.medico]}
  />
);
