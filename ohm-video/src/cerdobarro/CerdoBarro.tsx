import narracion from "../../guion/cerdobarro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Famadesuci,
  E1Nosudan,
  E2Protectors,
  E3Ordenados,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CERDOBARRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerdoBarro: React.FC = () => (
  <Short
    carpeta="cerdobarro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sucios, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Famadesuci", desde: T.sucios, hasta: T.glandulas, render: (t0) => <E0Famadesuci t0={t0} /> },
      { nombre: "E1Nosudan", desde: T.glandulas, hasta: T.solar, render: (t0) => <E1Nosudan t0={t0} /> },
      { nombre: "E2Protectors", desde: T.solar, hasta: T.yp, render: (t0) => <E2Protectors t0={t0} /> },
      { nombre: "E3Ordenados", desde: T.yp, hasta: T.eso, render: (t0) => <E3Ordenados t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["fama de sucios", T.sucios, T.glandulas, C.purpleLight],
      ["no sudan", T.glandulas, T.solar, C.yellow],
      ["protector solar", T.solar, T.yp, C.cyan],
      ["ordenados", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.razon, T.evaporarse, T.parasitos, T.lejos]}
  />
);
