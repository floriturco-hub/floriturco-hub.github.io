import narracion from "../../guion/pararrayosatrae/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Uniman,
  E1Uncaminofa,
  E2Atierra,
  E3Franklin,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PARARRAYOSATRAE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PararrayosAtrae: React.FC = () => (
  <Short
    carpeta="pararrayosatrae"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.varilla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Uniman", desde: T.varilla, hasta: T.camino, render: (t0) => <E0Uniman t0={t0} /> },
      { nombre: "E1Uncaminofa", desde: T.camino, hasta: T.cable, render: (t0) => <E1Uncaminofa t0={t0} /> },
      { nombre: "E2Atierra", desde: T.cable, hasta: T.yp, render: (t0) => <E2Atierra t0={t0} /> },
      { nombre: "E3Franklin", desde: T.yp, hasta: T.eso, render: (t0) => <E3Franklin t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿un imán?", T.varilla, T.camino, C.purpleLight],
      ["un camino fácil", T.camino, T.cable, C.yellow],
      ["a tierra", T.cable, T.yp, C.cyan],
      ["Franklin", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.iman, T.chispa, T.tejado, T.electricidad]}
  />
);
