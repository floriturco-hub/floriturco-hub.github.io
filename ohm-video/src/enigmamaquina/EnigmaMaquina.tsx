import narracion from "../../guion/enigmamaquina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Mensajesse,
  E1Losrotores,
  E2Lasbombas,
  E3Elerror,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ENIGMAMAQUINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EnigmaMaquina: React.FC = () => (
  <Short
    carpeta="enigmamaquina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.alemanes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Mensajesse", desde: T.alemanes, hasta: T.rotores, render: (t0) => <E0Mensajesse t0={t0} /> },
      { nombre: "E1Losrotores", desde: T.rotores, hasta: T.polacos, render: (t0) => <E1Losrotores t0={t0} /> },
      { nombre: "E2Lasbombas", desde: T.polacos, hasta: T.yp, render: (t0) => <E2Lasbombas t0={t0} /> },
      { nombre: "E3Elerror", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elerror t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["mensajes secretos", T.alemanes, T.rotores, C.purpleLight],
      ["los rotores", T.rotores, T.polacos, C.yellow],
      ["las bombas", T.polacos, T.yp, C.cyan],
      ["el error", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.escribir, T.dia, T.dos, T.tiempo]}
  />
);
