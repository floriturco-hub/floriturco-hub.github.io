import narracion from "../../guion/hongogigante/narracion.json";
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
  Individuo,
  Noche,
  Subsuelo,
  T,
} from "./Escenas";

export const DURACION_HONGOGIGANTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HongoGigante: React.FC = () => (
  <Short
    carpeta="hongogigante"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ballena, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ballena, hasta: T.armillaria, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Subsuelo", desde: T.armillaria, hasta: T.cientificos, render: (t0) => <Subsuelo t0={t0} /> },
      { nombre: "Individuo", desde: T.cientificos, hasta: T.yp, render: (t0) => <Individuo t0={t0} /> },
      { nombre: "Noche", desde: T.yp, hasta: T.eso, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Red bajo tierra", T.setas, T.cientificos, C.orange],
      ["Fuego de los zorros", T.brillar, T.eso, C.cyan],
    ]}
    tics={[0.6, T.hongo, T.individuo, T.brillar]}
  />
);
