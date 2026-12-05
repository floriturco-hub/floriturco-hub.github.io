import narracion from "../../guion/sirenamanati/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Tressirena,
  E1Manaties,
  E2Delejos,
  E3Notanhermo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SIRENAMANATI_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SirenaManati: React.FC = () => (
  <Short
    carpeta="sirenamanati"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.diario, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Tressirena", desde: T.diario, hasta: T.manaties, render: (t0) => <E0Tressirena t0={t0} /> },
      { nombre: "E1Manaties", desde: T.manaties, hasta: T.crias, render: (t0) => <E1Manaties t0={t0} /> },
      { nombre: "E2Delejos", desde: T.crias, hasta: T.yp, render: (t0) => <E2Delejos t0={t0} /> },
      { nombre: "E3Notanhermo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Notanhermo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["tres sirenas", T.diario, T.manaties, C.purpleLight],
      ["manatíes", T.manaties, T.crias, C.yellow],
      ["de lejos", T.crias, T.yp, C.cyan],
      ["no tan hermosas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.caribe, T.plantas, T.elefantes, T.hombre]}
  />
);
