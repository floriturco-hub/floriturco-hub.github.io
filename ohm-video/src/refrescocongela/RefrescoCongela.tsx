import narracion from "../../guion/refrescocongela/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Granizadoa,
  E1Sobreenfri,
  E2Lasburbuja,
  E3Revienta,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_REFRESCOCONGELA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RefrescoCongela: React.FC = () => (
  <Short
    carpeta="refrescocongela"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.congelador, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Granizadoa", desde: T.congelador, hasta: T.cero, render: (t0) => <E0Granizadoa t0={t0} /> },
      { nombre: "E1Sobreenfri", desde: T.cero, hasta: T.presion, render: (t0) => <E1Sobreenfri t0={t0} /> },
      { nombre: "E2Lasburbuja", desde: T.presion, hasta: T.yp, render: (t0) => <E2Lasburbuja t0={t0} /> },
      { nombre: "E3Revienta", desde: T.yp, hasta: T.eso, render: (t0) => <E3Revienta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["granizado al instante", T.congelador, T.cero, C.purpleLight],
      ["sobreenfriada", T.cero, T.presion, C.yellow],
      ["las burbujas", T.presion, T.yp, C.cyan],
      ["revienta", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.granizado, T.gas, T.ola, T.revienta]}
  />
);
