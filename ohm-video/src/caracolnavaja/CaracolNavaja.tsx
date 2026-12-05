import narracion from "../../guion/caracolnavaja/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sobreelfil,
  E1Unsolopie,
  E2Liquidaope,
  E3Unescudo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CARACOLNAVAJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CaracolNavaja: React.FC = () => (
  <Short
    carpeta="caracolnavaja"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.videos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sobreelfil", desde: T.videos, hasta: T.pie, render: (t0) => <E0Sobreelfil t0={t0} /> },
      { nombre: "E1Unsolopie", desde: T.pie, hasta: T.liquida, render: (t0) => <E1Unsolopie t0={t0} /> },
      { nombre: "E2Liquidaope", desde: T.liquida, hasta: T.yp, render: (t0) => <E2Liquidaope t0={t0} /> },
      { nombre: "E3Unescudo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unescudo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sobre el filo", T.videos, T.pie, C.purpleLight],
      ["un solo pie", T.pie, T.liquida, C.yellow],
      ["líquida o pegamento", T.liquida, T.yp, C.cyan],
      ["un escudo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cuchilla, T.moco, T.pegamento, T.cortar]}
  />
);
