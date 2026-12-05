import narracion from "../../guion/luzsolviaje/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Hace8minut,
  E1Ladistanci,
  E2Desdeelnuc,
  E3Milesdeano,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LUZSOLVIAJE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LuzSolViaje: React.FC = () => (
  <Short
    carpeta="luzsolviaje"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.miras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Hace8minut", desde: T.miras, hasta: T.trescientos, render: (t0) => <E0Hace8minut t0={t0} /> },
      { nombre: "E1Ladistanci", desde: T.trescientos, hasta: T.nucleo, render: (t0) => <E1Ladistanci t0={t0} /> },
      { nombre: "E2Desdeelnuc", desde: T.nucleo, hasta: T.yp, render: (t0) => <E2Desdeelnuc t0={t0} /> },
      { nombre: "E3Milesdeano", desde: T.yp, hasta: T.eso, render: (t0) => <E3Milesdeano t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["hace 8 minutos", T.miras, T.trescientos, C.purpleLight],
      ["la distancia", T.trescientos, T.nucleo, C.yellow],
      ["desde el núcleo", T.nucleo, T.yp, C.cyan],
      ["miles de años", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ocho, T.veinte, T.rebota, T.superficie]}
  />
);
