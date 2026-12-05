import narracion from "../../guion/piesolor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Muchosudor,
  E1Elzapato,
  E2Acidos,
  E3Primosdelq,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PIESOLOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiesOlor: React.FC = () => (
  <Short
    carpeta="piesolor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.glandulas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Muchosudor", desde: T.glandulas, hasta: T.sudor, render: (t0) => <E0Muchosudor t0={t0} /> },
      { nombre: "E1Elzapato", desde: T.sudor, hasta: T.alimentan, render: (t0) => <E1Elzapato t0={t0} /> },
      { nombre: "E2Acidos", desde: T.alimentan, hasta: T.yp, render: (t0) => <E2Acidos t0={t0} /> },
      { nombre: "E3Primosdelq", desde: T.yp, hasta: T.eso, render: (t0) => <E3Primosdelq t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["mucho sudor", T.glandulas, T.sudor, C.purpleLight],
      ["el zapato", T.sudor, T.alimentan, C.yellow],
      ["ácidos", T.alimentan, T.yp, C.cyan],
      ["primos del queso", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cuerpo, T.bacterias, T.isovalerico, T.limburger]}
  />
);
