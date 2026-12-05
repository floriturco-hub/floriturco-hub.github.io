import narracion from "../../guion/cucarachacabeza/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unasemana,
  E1Respirapor,
  E2Nosedesang,
  E3Desed,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CUCARACHACABEZA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CucarachaCabeza: React.FC = () => (
  <Short
    carpeta="cucarachacabeza"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caminando, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unasemana", desde: T.caminando, hasta: T.respira, render: (t0) => <E0Unasemana t0={t0} /> },
      { nombre: "E1Respirapor", desde: T.respira, hasta: T.presion, render: (t0) => <E1Respirapor t0={t0} /> },
      { nombre: "E2Nosedesang", desde: T.presion, hasta: T.yp, render: (t0) => <E2Nosedesang t0={t0} /> },
      { nombre: "E3Desed", desde: T.yp, hasta: T.eso, render: (t0) => <E3Desed t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una semana", T.caminando, T.respira, C.purpleLight],
      ["respira por el cuerpo", T.respira, T.presion, C.yellow],
      ["no se desangra", T.presion, T.yp, C.cyan],
      ["de sed", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.semana, T.espiraculos, T.patas, T.sed]}
  />
);
