import narracion from "../../guion/anguilaelectrica/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0800voltios,
  E1Noesanguil,
  E2Pilasenser,
  E3Elsalto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ANGUILAELECTRICA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AnguilaElectrica: React.FC = () => (
  <Short
    carpeta="anguilaelectrica"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.descargas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0800voltios", desde: T.descargas, hasta: T.pariente, render: (t0) => <E0800voltios t0={t0} /> },
      { nombre: "E1Noesanguil", desde: T.pariente, hasta: T.decima, render: (t0) => <E1Noesanguil t0={t0} /> },
      { nombre: "E2Pilasenser", desde: T.decima, hasta: T.yp, render: (t0) => <E2Pilasenser t0={t0} /> },
      { nombre: "E3Elsalto", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elsalto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["800 voltios", T.descargas, T.pariente, C.purpleLight],
      ["no es anguila", T.pariente, T.decima, C.yellow],
      ["pilas en serie", T.decima, T.yp, C.cyan],
      ["el salto", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ochocientos, T.pilas, T.paralizar, T.directo]}
  />
);
