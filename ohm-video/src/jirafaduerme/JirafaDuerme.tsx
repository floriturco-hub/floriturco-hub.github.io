import narracion from "../../guion/jirafaduerme/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ochohoras,
  E1Siestas,
  E2Siempreale,
  E3Elcuello,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_JIRAFADUERME_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JirafaDuerme: React.FC = () => (
  <Short
    carpeta="jirafaduerme"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ocho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ochohoras", desde: T.ocho, hasta: T.sabana, render: (t0) => <E0Ochohoras t0={t0} /> },
      { nombre: "E1Siestas", desde: T.sabana, hasta: T.peligroso, render: (t0) => <E1Siestas t0={t0} /> },
      { nombre: "E2Siempreale", desde: T.peligroso, hasta: T.yp, render: (t0) => <E2Siempreale t0={t0} /> },
      { nombre: "E3Elcuello", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elcuello t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ocho horas", T.ocho, T.sabana, C.purpleLight],
      ["siestas", T.sabana, T.peligroso, C.yellow],
      ["siempre alerta", T.peligroso, T.yp, C.cyan],
      ["el cuello", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.noche, T.siestas, T.zoologicos, T.lomo]}
  />
);
