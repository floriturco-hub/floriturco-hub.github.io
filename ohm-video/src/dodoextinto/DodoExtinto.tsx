import narracion from "../../guion/dodoextinto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Torpe,
  E1Islamauric,
  E2Nohuia,
  E3Unapaloma,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DODOEXTINTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DodoExtinto: React.FC = () => (
  <Short
    carpeta="dodoextinto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sinonimo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Torpe", desde: T.sinonimo, hasta: T.mauricio, render: (t0) => <E0Torpe t0={t0} /> },
      { nombre: "E1Islamauric", desde: T.mauricio, hasta: T.marineros, render: (t0) => <E1Islamauric t0={t0} /> },
      { nombre: "E2Nohuia", desde: T.marineros, hasta: T.yp, render: (t0) => <E2Nohuia t0={t0} /> },
      { nombre: "E3Unapaloma", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unapaloma t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿torpe?", T.sinonimo, T.mauricio, C.purpleLight],
      ["isla Mauricio", T.mauricio, T.marineros, C.yellow],
      ["no huía", T.marineros, T.yp, C.cyan],
      ["una paloma", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.existe, T.diez, T.huevos, T.nicobar]}
  />
);
