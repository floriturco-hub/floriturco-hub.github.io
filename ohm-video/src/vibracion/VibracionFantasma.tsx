import narracion from "../../guion/vibracion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aprende,
  Bucle,
  Cierre,
  Cuantos,
  Falsa,
  Gancho,
  Senales,
  T,
} from "./Escenas";

export const DURACION_VIBRACION_FANTASMA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VibracionFantasma: React.FC = () => (
  <Short
    carpeta="vibracion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bolsillo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bolsillo, hasta: T.fantasma, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Senales", desde: T.fantasma, hasta: T.mensajes, render: (t0) => <Senales t0={t0} /> },
      { nombre: "Aprende", desde: T.mensajes, hasta: T.falsa, render: (t0) => <Aprende t0={t0} /> },
      { nombre: "Falsa", desde: T.falsa, hasta: T.cuantos, render: (t0) => <Falsa t0={t0} /> },
      { nombre: "Cuantos", desde: T.cuantos, hasta: T.eso, render: (t0) => <Cuantos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Tu cerebro lo toma por vibración", T.interpretarlo, T.falsa, C.yellow],
      ["Casi 9 de cada 10 lo sienten", T.nueve, T.eso, C.yellow],
    ]}
    tics={[0.6, T.importante, T.nueve]}
  />
);
