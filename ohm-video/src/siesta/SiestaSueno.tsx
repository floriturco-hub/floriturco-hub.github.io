import narracion from "../../guion/siesta/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Amediatard,
  E1Elbajon,
  E2Lasiestaid,
  E3Lanasa,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SIESTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SiestaSueno: React.FC = () => (
  <Short
    carpeta="siesta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tarde, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Amediatard", desde: T.tarde, hasta: T.reloj, render: (t0) => <E0Amediatard t0={t0} /> },
      { nombre: "E1Elbajon", desde: T.reloj, hasta: T.ideal, render: (t0) => <E1Elbajon t0={t0} /> },
      { nombre: "E2Lasiestaid", desde: T.ideal, hasta: T.yp, render: (t0) => <E2Lasiestaid t0={t0} /> },
      { nombre: "E3Lanasa", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lanasa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["a media tarde", T.tarde, T.reloj, C.purpleLight],
      ["el bajón", T.reloj, T.ideal, C.yellow],
      ["la siesta ideal", T.ideal, T.yp, C.cyan],
      ["la NASA", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ojos, T.almuerces, T.aturdido, T.treinta]}
  />
);
