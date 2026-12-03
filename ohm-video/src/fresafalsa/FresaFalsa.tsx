import narracion from "../../guion/fresafalsa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Base,
  Bayas,
  Bucle,
  Cierre,
  Gancho,
  Puntitos,
  T,
} from "./Escenas";

export const DURACION_FRESAFALSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FresaFalsa: React.FC = () => (
  <Short
    carpeta="fresafalsa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.botanicos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.botanicos, hasta: T.puntitos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Puntitos", desde: T.puntitos, hasta: T.roja, render: (t0) => <Puntitos t0={t0} /> },
      { nombre: "Base", desde: T.roja, hasta: T.yp, render: (t0) => <Base t0={t0} /> },
      { nombre: "Bayas", desde: T.yp, hasta: T.eso, render: (t0) => <Bayas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Los frutos de verdad", T.frutos, T.roja, C.yellow],
      ["Base de la flor", T.flor, T.yp, C.red],
    ]}
    tics={[0.6, T.frutos, T.platano]}
  />
);
