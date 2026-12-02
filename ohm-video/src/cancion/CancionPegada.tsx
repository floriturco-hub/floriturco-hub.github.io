import narracion from "../../guion/cancion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Chicle,
  Cierre,
  Gancho,
  Gusano,
  Trocito,
  T,
} from "./Escenas";

export const DURACION_CANCION_PEGADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CancionPegada: React.FC = () => (
  <Short
    carpeta="cancion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pedazo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pedazo, hasta: T.gusano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gusano", desde: T.gusano, hasta: T.completa, render: (t0) => <Gusano t0={t0} /> },
      { nombre: "Trocito", desde: T.completa, hasta: T.chicle2, render: (t0) => <Trocito t0={t0} /> },
      { nombre: "Chicle", desde: T.chicle2, hasta: T.asi, render: (t0) => <Chicle t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un trocito sin terminar", T.terminar, T.entera, C.purpleLight],
      ["Truco: masticar chicle", T.reduce, T.asi, C.yellow],
    ]}
    tics={[0.6, T.trocito, T.reduce]}
  />
);
