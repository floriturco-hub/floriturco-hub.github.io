import narracion from "../../guion/nieveblanca/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Hielotrans,
  E1Muchoscris,
  E2Milesdereb,
  E3Luzazul,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_NIEVEBLANCA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NieveBlanca: React.FC = () => (
  <Short
    carpeta="nieveblanca"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.transparente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Hielotrans", desde: T.transparente, hasta: T.copo, render: (t0) => <E0Hielotrans t0={t0} /> },
      { nombre: "E1Muchoscris", desde: T.copo, hasta: T.rebota, render: (t0) => <E1Muchoscris t0={t0} /> },
      { nombre: "E2Milesdereb", desde: T.rebota, hasta: T.yp, render: (t0) => <E2Milesdereb t0={t0} /> },
      { nombre: "E3Luzazul", desde: T.yp, hasta: T.eso, render: (t0) => <E3Luzazul t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["hielo transparente", T.transparente, T.copo, C.purpleLight],
      ["muchos cristales", T.copo, T.rebota, C.yellow],
      ["miles de rebotes", T.rebota, T.yp, C.cyan],
      ["luz azul", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.blanquisima, T.aire, T.azucar, T.sobrevive]}
  />
);
