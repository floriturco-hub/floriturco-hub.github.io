import narracion from "../../guion/tecolor/narracion.json";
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
  Escala,
  FlorEsc,
  Forma,
  Gancho,
  Pigmentos,
  Rosa,
  T,
} from "./Escenas";

export const DURACION_TE_CAMBIA_COLOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TeCambiaColor: React.FC = () => (
  <Short
    carpeta="tecolor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.azul, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.azul, hasta: T.flor, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "FlorEsc", desde: T.flor, hasta: T.petalos, render: (t0) => <FlorEsc t0={t0} /> },
      { nombre: "Pigmentos", desde: T.petalos, hasta: T.forma, render: (t0) => <Pigmentos t0={t0} /> },
      { nombre: "Forma", desde: T.forma, hasta: T.normal, render: (t0) => <Forma t0={t0} /> },
      { nombre: "Escala", desde: T.normal, hasta: T.rosa2, render: (t0) => <Escala t0={t0} /> },
      { nombre: "Rosa", desde: T.rosa2, hasta: T.eso, render: (t0) => <Rosa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Antocianinas: cambian con la acidez", T.acidez, T.normal, C.purpleLight],
      ["Más ácido: más rosa", T.limon2, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.morado, T.limon2]}
  />
);
