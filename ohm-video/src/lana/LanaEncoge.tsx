import narracion from "../../guion/lana/narracion.json";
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
  Escamas,
  Gancho,
  Recuperar,
  Roce,
  Trinquete,
  T,
} from "./Escenas";

export const DURACION_LANA_ENCOGE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LanaEncoge: React.FC = () => (
  <Short
    carpeta="lana"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caliente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.caliente, hasta: T.oveja, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Escamas", desde: T.oveja, hasta: T.lavadora, render: (t0) => <Escamas t0={t0} /> },
      { nombre: "Roce", desde: T.lavadora, hasta: T.trinquete, render: (t0) => <Roce t0={t0} /> },
      { nombre: "Trinquete", desde: T.trinquete, hasta: T.recuperarlo2, render: (t0) => <Trinquete t0={t0} /> },
      { nombre: "Recuperar", desde: T.recuperarlo2, hasta: T.eso, render: (t0) => <Recuperar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Escamas que se traban: trinquete", T.volver, T.recuperarlo2, C.purpleLight],
      ["Agua tibia + acondicionador", T.acondicionador, T.eso, C.cyan],
    ]}
    tics={[0.6, T.enganchan, T.fieltro]}
  />
);
