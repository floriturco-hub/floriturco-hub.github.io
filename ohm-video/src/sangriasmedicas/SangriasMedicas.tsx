import narracion from "../../guion/sangriasmedicas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lasangria,
  E1Cuatrohumo,
  E2Sanguijuel,
  E3Washington,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SANGRIASMEDICAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SangriasMedicas: React.FC = () => (
  <Short
    carpeta="sangriasmedicas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lasangria", desde: T.dos, hasta: T.humores, render: (t0) => <E0Lasangria t0={t0} /> },
      { nombre: "E1Cuatrohumo", desde: T.humores, hasta: T.vena, render: (t0) => <E1Cuatrohumo t0={t0} /> },
      { nombre: "E2Sanguijuel", desde: T.vena, hasta: T.yp, render: (t0) => <E2Sanguijuel t0={t0} /> },
      { nombre: "E3Washington", desde: T.yp, hasta: T.eso, render: (t0) => <E3Washington t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la sangría", T.dos, T.humores, C.purpleLight],
      ["cuatro humores", T.humores, T.vena, C.yellow],
      ["sanguijuelas", T.vena, T.yp, C.cyan],
      ["Washington", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.sangria, T.equilibrio, T.hierro, T.litros]}
  />
);
