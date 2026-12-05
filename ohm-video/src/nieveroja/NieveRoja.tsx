import narracion from "../../guion/nieveroja/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nieverosa,
  E1Unalga,
  E2Protectors,
  E3Nievesandi,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_NIEVEROJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NieveRoja: React.FC = () => (
  <Short
    carpeta="nieveroja"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.montanas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nieverosa", desde: T.montanas, hasta: T.alga, render: (t0) => <E0Nieverosa t0={t0} /> },
      { nombre: "E1Unalga", desde: T.alga, hasta: T.pigmento, render: (t0) => <E1Unalga t0={t0} /> },
      { nombre: "E2Protectors", desde: T.pigmento, hasta: T.yp, render: (t0) => <E2Protectors t0={t0} /> },
      { nombre: "E3Nievesandi", desde: T.yp, hasta: T.eso, render: (t0) => <E3Nievesandi t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["nieve rosa", T.montanas, T.alga, C.purpleLight],
      ["un alga", T.alga, T.pigmento, C.yellow],
      ["protector solar", T.pigmento, T.yp, C.cyan],
      ["nieve sandía", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.jugo, T.deshielo, T.glaciares, T.sandia]}
  />
);
