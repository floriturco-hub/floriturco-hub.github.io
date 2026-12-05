import narracion from "../../guion/cerumentipos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Dostipos,
  E1Humeda,
  E2Seca,
  E3Elmismogen,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CERUMENTIPOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerumenTipos: React.FC = () => (
  <Short
    carpeta="cerumentipos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cerumen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Dostipos", desde: T.cerumen, hasta: T.europeo, render: (t0) => <E0Dostipos t0={t0} /> },
      { nombre: "E1Humeda", desde: T.europeo, hasta: T.asia, render: (t0) => <E1Humeda t0={t0} /> },
      { nombre: "E2Seca", desde: T.asia, hasta: T.yp, render: (t0) => <E2Seca t0={t0} /> },
      { nombre: "E3Elmismogen", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elmismogen t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dos tipos", T.cerumen, T.europeo, C.purpleLight],
      ["húmeda", T.europeo, T.asia, C.yellow],
      ["seca", T.asia, T.yp, C.cyan],
      ["el mismo gen", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.gen, T.humeda, T.abcc11, T.olor]}
  />
);
