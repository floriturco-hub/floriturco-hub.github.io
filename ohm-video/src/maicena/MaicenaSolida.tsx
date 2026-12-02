import narracion from "../../guion/maicena/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  Dedos,
  Gancho,
  GranosEscena,
  Mezcla,
  Piscina,
  T,
} from "./Escenas";

export const DURACION_MAICENA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MaicenaSolida: React.FC = () => (
  <Short
    carpeta="maicena"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mezcla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Mezcla", desde: T.mezcla, hasta: T.dedos, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Dedos", desde: T.dedos, hasta: T.razon, render: (t0) => <Dedos t0={t0} /> },
      { nombre: "GranosEscena", desde: T.razon, hasta: T.piscina, render: (t0) => <GranosEscena t0={t0} /> },
      { nombre: "Piscina", desde: T.piscina, hasta: T.ni, render: (t0) => <Piscina t0={t0} /> },
      { nombre: "Cierre", desde: T.ni, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Fluido no newtoniano", T.newtoniano, T.piscina, C.yellow],
      ["Correr sobre maicena", T.corres, T.ni, C.cyan],
    ]}
    tics={[0.6, T.golpeas, T.detienes]}
  />
);
