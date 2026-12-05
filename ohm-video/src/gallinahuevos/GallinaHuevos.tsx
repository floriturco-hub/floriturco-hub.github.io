import narracion from "../../guion/gallinahuevos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Singallo,
  E1Unovulo,
  E2Elrecorrid,
  E3Acontraluz,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GALLINAHUEVOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GallinaHuevos: React.FC = () => (
  <Short
    carpeta="gallinahuevos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.granja, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Singallo", desde: T.granja, hasta: T.ovulan, render: (t0) => <E0Singallo t0={t0} /> },
      { nombre: "E1Unovulo", desde: T.ovulan, hasta: T.oviducto, render: (t0) => <E1Unovulo t0={t0} /> },
      { nombre: "E2Elrecorrid", desde: T.oviducto, hasta: T.yp, render: (t0) => <E2Elrecorrid t0={t0} /> },
      { nombre: "E3Acontraluz", desde: T.yp, hasta: T.eso, render: (t0) => <E3Acontraluz t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin gallo", T.granja, T.ovulan, C.purpleLight],
      ["un óvulo", T.ovulan, T.oviducto, C.yellow],
      ["el recorrido", T.oviducto, T.yp, C.cyan],
      ["a contraluz", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.dia, T.yema, T.embrion, T.venas]}
  />
);
