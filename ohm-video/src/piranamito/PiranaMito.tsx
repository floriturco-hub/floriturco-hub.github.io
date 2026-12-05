import narracion from "../../guion/piranamito/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Enminutos,
  E1Quecomen,
  E2Mordiscos,
  E3Unmontaje,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PIRANAMITO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiranaMito: React.FC = () => (
  <Short
    carpeta="piranamito"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cardumen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Enminutos", desde: T.cardumen, hasta: T.cuchillas, render: (t0) => <E0Enminutos t0={t0} /> },
      { nombre: "E1Quecomen", desde: T.cuchillas, hasta: T.mordiscos, render: (t0) => <E1Quecomen t0={t0} /> },
      { nombre: "E2Mordiscos", desde: T.mordiscos, hasta: T.yp, render: (t0) => <E2Mordiscos t0={t0} /> },
      { nombre: "E3Unmontaje", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unmontaje t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["en minutos", T.cardumen, T.cuchillas, C.purpleLight],
      ["qué comen", T.cuchillas, T.mordiscos, C.yellow],
      ["mordiscos", T.mordiscos, T.yp, C.cyan],
      ["un montaje", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.huesos, T.protegerse, T.nidos, T.encerradas]}
  />
);
