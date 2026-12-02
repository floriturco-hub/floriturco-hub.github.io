import narracion from "../../guion/glaciarsangra/narracion.json";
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
  Gancho,
  Lago,
  Nombre,
  Oxida,
  Vida,
  T,
} from "./Escenas";

export const DURACION_GLACIAR_SANGRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GlaciarSangra: React.FC = () => (
  <Short
    carpeta="glaciarsangra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.antartida, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.antartida, hasta: T.cataratas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.cataratas, hasta: T.lago, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Lago", desde: T.lago, hasta: T.grieta, render: (t0) => <Lago t0={t0} /> },
      { nombre: "Oxida", desde: T.grieta, hasta: T.vida2, render: (t0) => <Oxida t0={t0} /> },
      { nombre: "Vida", desde: T.vida2, hasta: T.eso, render: (t0) => <Vida t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Hierro + aire = óxido rojo", T.rojo, T.vida2, C.red],
      ["Microbios que respiran hierro", T.respiran, T.eso, C.cyan],
    ]}
    tics={[0.6, T.oxida, T.respiran]}
  />
);
