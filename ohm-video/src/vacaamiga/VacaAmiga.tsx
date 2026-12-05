import narracion from "../../guion/vacaamiga/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unacompane,
  E1Elestudio,
  E2Mastranqui,
  E3Separadas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_VACAAMIGA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VacaAmiga: React.FC = () => (
  <Short
    carpeta="vacaamiga"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rebano, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unacompane", desde: T.rebano, hasta: T.northampton, render: (t0) => <E0Unacompane t0={t0} /> },
      { nombre: "E1Elestudio", desde: T.northampton, hasta: T.favorita, render: (t0) => <E1Elestudio t0={t0} /> },
      { nombre: "E2Mastranqui", desde: T.favorita, hasta: T.yp, render: (t0) => <E2Mastranqui t0={t0} /> },
      { nombre: "E3Separadas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Separadas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una compañera", T.rebano, T.northampton, C.purpleLight],
      ["el estudio", T.northampton, T.favorita, C.yellow],
      ["más tranquilas", T.favorita, T.yp, C.cyan],
      ["separadas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.companera, T.estres, T.decenas, T.sanas]}
  />
);
