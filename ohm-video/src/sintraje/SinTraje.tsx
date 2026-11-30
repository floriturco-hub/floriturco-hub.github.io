import narracion from "../../guion/sintraje/narracion.json";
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
  Nasa,
  Oxigeno,
  Piel,
  T,
} from "./Escenas";

export const DURACION_SINTRAJE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SinTraje: React.FC = () => (
  <Short
    carpeta="sintraje"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peliculas, hasta: T.explotas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Piel", desde: T.explotas, hasta: T.oxigeno, render: (t0) => <Piel t0={t0} /> },
      { nombre: "Oxigeno", desde: T.oxigeno, hasta: T.tecnico, render: (t0) => <Oxigeno t0={t0} /> },
      { nombre: "Nasa", desde: T.tecnico, hasta: T.porEso, render: (t0) => <Nasa t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Hipoxia", T.oxigeno, T.tecnico, C.cyan],
    ]}
    tics={[0.6, T.saliva, T.salvo]}
  />
);
