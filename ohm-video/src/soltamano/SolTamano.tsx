import narracion from "../../guion/soltamano/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Igualquela,
  E1Unacasuali,
  E2Elgigante,
  E3Unmillon,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SOLTAMANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SolTamano: React.FC = () => (
  <Short
    carpeta="soltamano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cielo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Igualquela", desde: T.cielo, hasta: T.casualidad, render: (t0) => <E0Igualquela t0={t0} /> },
      { nombre: "E1Unacasuali", desde: T.casualidad, hasta: T.eclipse, render: (t0) => <E1Unacasuali t0={t0} /> },
      { nombre: "E2Elgigante", desde: T.eclipse, hasta: T.yp, render: (t0) => <E2Elgigante t0={t0} /> },
      { nombre: "E3Unmillon", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unmillon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["igual que la Luna", T.cielo, T.casualidad, C.purpleLight],
      ["una casualidad", T.casualidad, T.eclipse, C.yellow],
      ["el gigante", T.eclipse, T.yp, C.cyan],
      ["un millón", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.luna, T.lejos, T.minutos, T.planetas]}
  />
);
