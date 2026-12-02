import narracion from "../../guion/cerillo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cabeza,
  Chispa,
  Cierre,
  Gancho,
  Seguros,
  Tira,
  T,
} from "./Escenas";

export const DURACION_CERILLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Cerillo: React.FC = () => (
  <Short
    carpeta="cerillo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.raspas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.raspas, hasta: T.cabeza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cabeza", desde: T.cabeza, hasta: T.mezcla, render: (t0) => <Cabeza t0={t0} /> },
      { nombre: "Tira", desde: T.mezcla, hasta: T.raspar, render: (t0) => <Tira t0={t0} /> },
      { nombre: "Chispa", desde: T.raspar, hasta: T.solo2, render: (t0) => <Chispa t0={t0} /> },
      { nombre: "Seguros", desde: T.solo2, hasta: T.asi, render: (t0) => <Seguros t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Fósforo rojo en la caja", T.rojo, T.raspar, C.red],
      ["Separados: seguros", T.separados, T.asi, C.yellow],
    ]}
    tics={[0.6, T.fuego, T.chispa]}
  />
);
