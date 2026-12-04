import narracion from "../../guion/platanoclon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Brotes,
  Bucle,
  Cavendish,
  Cierre,
  Gancho,
  Gros,
  Riesgo,
  T,
} from "./Escenas";

export const DURACION_PLATANOCLON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlatanoClon: React.FC = () => (
  <Short
    carpeta="platanoclon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.comes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.comes, hasta: T.variedad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cavendish", desde: T.variedad, hasta: T.siembran, render: (t0) => <Cavendish t0={t0} /> },
      { nombre: "Brotes", desde: T.siembran, hasta: T.problema, render: (t0) => <Brotes t0={t0} /> },
      { nombre: "Riesgo", desde: T.problema, hasta: T.yp, render: (t0) => <Riesgo t0={t0} /> },
      { nombre: "Gros", desde: T.yp, hasta: T.eso, render: (t0) => <Gros t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["idénticos", T.comes, T.variedad, C.yellow],
      ["Cavendish", T.variedad, T.siembran, C.yellow],
      ["copias exactas", T.siembran, T.problema, C.cyan],
      ["una ataca a todas", T.problema, T.yp, C.red],
      ["Gros Michel", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.identico, T.cavendish, T.copia, T.acabar, T.hongo]}
  />
);
