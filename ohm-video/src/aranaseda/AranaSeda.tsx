import narracion from "../../guion/aranaseda/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Casiinvisi,
  E1Masfuerte,
  E2Fabricades,
  E3Unaredgiga,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARANASEDA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AranaSeda: React.FC = () => (
  <Short
    carpeta="aranaseda"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hilo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Casiinvisi", desde: T.hilo, hasta: T.acero, render: (t0) => <E0Casiinvisi t0={t0} /> },
      { nombre: "E1Masfuerte", desde: T.acero, hasta: T.liquida, render: (t0) => <E1Masfuerte t0={t0} /> },
      { nombre: "E2Fabricades", desde: T.liquida, hasta: T.yp, render: (t0) => <E2Fabricades t0={t0} /> },
      { nombre: "E3Unaredgiga", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unaredgiga t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["casi invisible", T.hilo, T.acero, C.purpleLight],
      ["más fuerte", T.acero, T.liquida, C.yellow],
      ["fábrica de seda", T.liquida, T.yp, C.cyan],
      ["una red gigante", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fino, T.tercio, T.siete, T.avion]}
  />
);
