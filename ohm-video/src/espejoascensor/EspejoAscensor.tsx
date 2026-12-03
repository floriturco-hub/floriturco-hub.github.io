import narracion from "../../guion/espejoascensor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Espera,
  Gancho,
  Grande,
  Silla,
  T,
} from "./Escenas";

export const DURACION_ESPEJOASCENSOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EspejoAscensor: React.FC = () => (
  <Short
    carpeta="espejoascensor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.casi, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.casi, hasta: T.comunes, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Espera", desde: T.comunes, hasta: T.ademas, render: (t0) => <Espera t0={t0} /> },
      { nombre: "Grande", desde: T.ademas, hasta: T.yp, render: (t0) => <Grande t0={t0} /> },
      { nombre: "Silla", desde: T.yp, hasta: T.eso, render: (t0) => <Silla t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La espera vuela", T.fabricantes, T.ademas, C.cyan],
      ["Accesibilidad", T.silla, T.eso, C.yellow],
    ]}
    tics={[0.6, T.fabricantes, T.grande, T.atras]}
  />
);
