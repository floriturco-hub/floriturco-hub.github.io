import narracion from "../../guion/pulmoncancha/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Entupecho,
  E1Alveolos,
  E2Superficie,
  E3Mediacanch,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PULMONCANCHA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PulmonCancha: React.FC = () => (
  <Short
    carpeta="pulmoncancha"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pecho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Entupecho", desde: T.pecho, hasta: T.tubos, render: (t0) => <E0Entupecho t0={t0} /> },
      { nombre: "E1Alveolos", desde: T.tubos, hasta: T.superficie, render: (t0) => <E1Alveolos t0={t0} /> },
      { nombre: "E2Superficie", desde: T.superficie, hasta: T.yp, render: (t0) => <E2Superficie t0={t0} /> },
      { nombre: "E3Mediacanch", desde: T.yp, hasta: T.eso, render: (t0) => <E3Mediacanch t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["en tu pecho", T.pecho, T.tubos, C.purpleLight],
      ["alvéolos", T.tubos, T.superficie, C.yellow],
      ["superficie doblada", T.superficie, T.yp, C.cyan],
      ["media cancha", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.balones, T.oxigeno, T.toalla, T.tenis]}
  />
);
