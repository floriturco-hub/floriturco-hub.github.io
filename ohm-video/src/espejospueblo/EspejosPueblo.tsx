import narracion from "../../guion/espejospueblo/narracion.json";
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
  Espejos,
  Gancho,
  Idea,
  Italia,
  Sombra,
  T,
} from "./Escenas";

export const DURACION_ESPEJOSPUEBLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EspejosPueblo: React.FC = () => (
  <Short
    carpeta="espejospueblo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rjukan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.rjukan, hasta: T.rjukan2, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sombra", desde: T.rjukan2, hasta: T.instalo, render: (t0) => <Sombra t0={t0} /> },
      { nombre: "Espejos", desde: T.instalo, hasta: T.idea, render: (t0) => <Espejos t0={t0} /> },
      { nombre: "Idea", desde: T.idea, hasta: T.yi, render: (t0) => <Idea t0={t0} /> },
      { nombre: "Italia", desde: T.yi, hasta: T.eso, render: (t0) => <Italia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Las montañas tapan el sol", T.montanas, T.instalo, C.cyan],
      ["Espejos que siguen al sol", T.gira, T.idea, C.yellow],
    ]}
    tics={[0.6, T.tres, T.viganella]}
  />
);
