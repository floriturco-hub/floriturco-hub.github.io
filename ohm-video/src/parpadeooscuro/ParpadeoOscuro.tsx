import narracion from "../../guion/parpadeooscuro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E015porminut,
  E1Unahoraaos,
  E2Pantallas,
  E3Elcerebror,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PARPADEOOSCURO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParpadeoOscuro: React.FC = () => (
  <Short
    carpeta="parpadeooscuro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.quince, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E015porminut", desde: T.quince, hasta: T.diez, render: (t0) => <E015porminut t0={t0} /> },
      { nombre: "E1Unahoraaos", desde: T.diez, hasta: T.bebes, render: (t0) => <E1Unahoraaos t0={t0} /> },
      { nombre: "E2Pantallas", desde: T.bebes, hasta: T.yp, render: (t0) => <E2Pantallas t0={t0} /> },
      { nombre: "E3Elcerebror", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elcerebror t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["15 por minuto", T.quince, T.diez, C.purpleLight],
      ["una hora a oscuras", T.diez, T.bebes, C.yellow],
      ["pantallas", T.bebes, T.yp, C.cyan],
      ["el cerebro rellena", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.decima, T.lagrimas, T.secan, T.rellena]}
  />
);
