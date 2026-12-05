import narracion from "../../guion/corazonelectrico/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinordenes,
  E1Marcapasos,
  E2Lachispa,
  E3Fueradelcu,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CORAZONELECTRICO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CorazonElectrico: React.FC = () => (
  <Short
    carpeta="corazonelectrico"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cerebro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinordenes", desde: T.cerebro, hasta: T.pared, render: (t0) => <E0Sinordenes t0={t0} /> },
      { nombre: "E1Marcapasos", desde: T.pared, hasta: T.chispa, render: (t0) => <E1Marcapasos t0={t0} /> },
      { nombre: "E2Lachispa", desde: T.chispa, hasta: T.yp, render: (t0) => <E2Lachispa t0={t0} /> },
      { nombre: "E3Fueradelcu", desde: T.yp, hasta: T.eso, render: (t0) => <E3Fueradelcu t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin órdenes", T.cerebro, T.pared, C.purpleLight],
      ["marcapasos natural", T.pared, T.chispa, C.yellow],
      ["la chispa", T.chispa, T.yp, C.cyan],
      ["fuera del cuerpo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.latido, T.marcapasos, T.artificiales, T.trasplantes]}
  />
);
