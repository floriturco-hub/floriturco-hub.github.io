import narracion from "../../guion/gladiadorescebada/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Carnivoros,
  E1Efeso,
  E2Hombresdec,
  E3Cenizaenvi,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GLADIADORESCEBADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GladiadoresCebada: React.FC = () => (
  <Short
    carpeta="gladiadorescebada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.carnivoros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Carnivoros", desde: T.carnivoros, hasta: T.catorce, render: (t0) => <E0Carnivoros t0={t0} /> },
      { nombre: "E1Efeso", desde: T.catorce, hasta: T.hordearii, render: (t0) => <E1Efeso t0={t0} /> },
      { nombre: "E2Hombresdec", desde: T.hordearii, hasta: T.yp, render: (t0) => <E2Hombresdec t0={t0} /> },
      { nombre: "E3Cenizaenvi", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cenizaenvi t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["carnívoros", T.carnivoros, T.catorce, C.purpleLight],
      ["Éfeso", T.catorce, T.hordearii, C.yellow],
      ["hombres de cebada", T.hordearii, T.yp, C.cyan],
      ["ceniza en vinagre", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.huesos, T.cebada, T.publico, T.calcio]}
  />
);
