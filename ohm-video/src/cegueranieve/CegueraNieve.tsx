import narracion from "../../guion/cegueranieve/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ciegospord,
  E1Reflejaelu,
  E2Corneaquem,
  E3Gafasderen,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CEGUERANIEVE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CegueraNieve: React.FC = () => (
  <Short
    carpeta="cegueranieve"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.montanistas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ciegospord", desde: T.montanistas, hasta: T.refleja, render: (t0) => <E0Ciegospord t0={t0} /> },
      { nombre: "E1Reflejaelu", desde: T.refleja, hasta: T.cornea, render: (t0) => <E1Reflejaelu t0={t0} /> },
      { nombre: "E2Corneaquem", desde: T.cornea, hasta: T.yp, render: (t0) => <E2Corneaquem t0={t0} /> },
      { nombre: "E3Gafasderen", desde: T.yp, hasta: T.eso, render: (t0) => <E3Gafasderen t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ciegos por días", T.montanistas, T.refleja, C.purpleLight],
      ["refleja el UV", T.refleja, T.cornea, C.yellow],
      ["córnea quemada", T.cornea, T.yp, C.cyan],
      ["gafas de rendija", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.soleado, T.doble, T.nubla, T.rendija]}
  />
);
