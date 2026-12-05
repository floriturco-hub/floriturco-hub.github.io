import narracion from "../../guion/turbulenciaavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sesacude,
  E1Olasdeaire,
  E2Alasflexib,
  E3Elcinturon,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TURBULENCIAAVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TurbulenciaAvion: React.FC = () => (
  <Short
    carpeta="turbulenciaavion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sacude, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sesacude", desde: T.sacude, hasta: T.irregular, render: (t0) => <E0Sesacude t0={t0} /> },
      { nombre: "E1Olasdeaire", desde: T.irregular, hasta: T.disenados, render: (t0) => <E1Olasdeaire t0={t0} /> },
      { nombre: "E2Alasflexib", desde: T.disenados, hasta: T.yp, render: (t0) => <E2Alasflexib t0={t0} /> },
      { nombre: "E3Elcinturon", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elcinturon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["se sacude", T.sacude, T.irregular, C.purpleLight],
      ["olas de aire", T.irregular, T.disenados, C.yellow],
      ["alas flexibles", T.disenados, T.yp, C.cyan],
      ["el cinturón", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.peor, T.despejado, T.evitan, T.sujetos]}
  />
);
