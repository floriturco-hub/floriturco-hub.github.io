import narracion from "../../guion/musgonorte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Perdidoene,
  E1Algodelogi,
  E2Perono,
  E3Elsolylapo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MUSGONORTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MusgoNorte: React.FC = () => (
  <Short
    carpeta="musgonorte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pierdes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Perdidoene", desde: T.pierdes, hasta: T.logica, render: (t0) => <E0Perdidoene t0={t0} /> },
      { nombre: "E1Algodelogi", desde: T.logica, hasta: T.denso, render: (t0) => <E1Algodelogi t0={t0} /> },
      { nombre: "E2Perono", desde: T.denso, hasta: T.yp, render: (t0) => <E2Perono t0={t0} /> },
      { nombre: "E3Elsolylapo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elsolylapo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["perdido en el bosque", T.pierdes, T.logica, C.purpleLight],
      ["algo de lógica", T.logica, T.denso, C.yellow],
      ["pero no", T.denso, T.yp, C.cyan],
      ["el sol y la Polar", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.marca, T.sol, T.reves, T.polar]}
  />
);
