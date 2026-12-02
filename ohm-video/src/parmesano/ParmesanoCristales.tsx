import narracion from "../../guion/parmesano/narracion.json";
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
  Gancho,
  NoSal,
  Proteinas,
  Quesos,
  Senal,
  Tirosina,
  T,
} from "./Escenas";

export const DURACION_PARMESANO_CRISTALES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParmesanoCristales: React.FC = () => (
  <Short
    carpeta="parmesano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.muerdes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.muerdes, hasta: T.sal2, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "NoSal", desde: T.sal2, hasta: T.madura, render: (t0) => <NoSal t0={t0} /> },
      { nombre: "Proteinas", desde: T.madura, hasta: T.tirosina, render: (t0) => <Proteinas t0={t0} /> },
      { nombre: "Tirosina", desde: T.tirosina, hasta: T.curados, render: (t0) => <Tirosina t0={t0} /> },
      { nombre: "Quesos", desde: T.curados, hasta: T.senal2, render: (t0) => <Quesos t0={t0} /> },
      { nombre: "Senal", desde: T.senal2, hasta: T.esos, render: (t0) => <Senal t0={t0} /> },
      { nombre: "Cierre", desde: T.esos, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cristales de tirosina", T.tirosina, T.curados, C.yellow],
      ["Buena señal: meses de maduración", T.meses, T.esos, C.yellow],
    ]}
    tics={[0.6, T.crujen, T.curado]}
  />
);
