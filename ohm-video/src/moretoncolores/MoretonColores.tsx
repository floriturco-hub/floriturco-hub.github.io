import narracion from "../../guion/moretoncolores/narracion.json";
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
  Edad,
  Etapas,
  Gancho,
  Vasos,
  T,
} from "./Escenas";

export const DURACION_MORETONCOLORES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MoretonColores: React.FC = () => (
  <Short
    carpeta="moretoncolores"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.golpeas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.golpeas, hasta: T.golpe, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vasos", desde: T.golpe, hasta: T.defensas, render: (t0) => <Vasos t0={t0} /> },
      { nombre: "Etapas", desde: T.defensas, hasta: T.yp, render: (t0) => <Etapas t0={t0} /> },
      { nombre: "Edad", desde: T.yp, hasta: T.eso, render: (t0) => <Edad t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sangre escapada", T.sangre, T.defensas, C.red],
      ["Biliverdina y bilirrubina", T.biliverdina, T.yp, C.yellow],
    ]}
    tics={[0.6, T.biliverdina, T.bilirrubina]}
  />
);
