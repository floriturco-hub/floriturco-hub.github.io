import narracion from "../../guion/cejas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Puroadorno,
  E1Uncanal,
  E2Expresion,
  E3Lasfotos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CEJAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CejasFuncion: React.FC = () => (
  <Short
    carpeta="cejas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tira, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Puroadorno", desde: T.tira, hasta: T.arco, render: (t0) => <E0Puroadorno t0={t0} /> },
      { nombre: "E1Uncanal", desde: T.arco, hasta: T.expresarte, render: (t0) => <E1Uncanal t0={t0} /> },
      { nombre: "E2Expresion", desde: T.expresarte, hasta: T.yp, render: (t0) => <E2Expresion t0={t0} /> },
      { nombre: "E3Lasfotos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lasfotos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["puro adorno", T.tira, T.arco, C.purpleLight],
      ["un canal", T.arco, T.expresarte, C.yellow],
      ["expresión", T.expresarte, T.yp, C.cyan],
      ["las fotos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.adorno, T.sienes, T.tristeza, T.ojos]}
  />
);
