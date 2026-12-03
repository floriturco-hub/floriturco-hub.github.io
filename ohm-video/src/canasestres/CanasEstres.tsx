import narracion from "../../guion/canasestres/narracion.json";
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
  Color,
  Gancho,
  Harvard,
  Noche,
  T,
} from "./Escenas";

export const DURACION_CANASESTRES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CanasEstres: React.FC = () => (
  <Short
    carpeta="canasestres"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.maria, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.maria, hasta: T.melanocitos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Color", desde: T.melanocitos, hasta: T.harvard, render: (t0) => <Color t0={t0} /> },
      { nombre: "Harvard", desde: T.harvard, hasta: T.yp, render: (t0) => <Harvard t0={t0} /> },
      { nombre: "Noche", desde: T.yp, hasta: T.eso, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Melanocitos", T.melanocitos, T.harvard, C.yellow],
      ["Noradrenalina", T.noradrenalina, T.yp, C.orange],
    ]}
    tics={[0.6, T.raiz, T.blanco]}
  />
);
