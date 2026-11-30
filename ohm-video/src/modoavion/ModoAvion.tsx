import narracion from "../../guion/modoavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cabina,
  Cierre,
  Gancho,
  Red,
  Senal,
  T,
} from "./Escenas";

export const DURACION_MODOAVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ModoAvion: React.FC = () => (
  <Short
    carpeta="modoavion"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.despegar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.despegar, hasta: T.accidente, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Senal", desde: T.accidente, hasta: T.auriculares, render: (t0) => <Senal t0={t0} /> },
      { nombre: "Cabina", desde: T.auriculares, hasta: T.cientos, render: (t0) => <Cabina t0={t0} /> },
      { nombre: "Red", desde: T.cientos, hasta: T.porEso, render: (t0) => <Red t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Interferencia", T.auriculares, T.cientos, C.cyan],
    ]}
    tics={[0.6, T.zumbido2, T.satura]}
  />
);
