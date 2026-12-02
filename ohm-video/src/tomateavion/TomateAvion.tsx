import narracion from "../../guion/tomateavion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bajan,
  Bucle,
  Cabina,
  Cierre,
  Comida,
  Gancho,
  JugoTomate,
  Nariz,
  Ruido,
  T,
} from "./Escenas";

export const DURACION_TOMATE_AVION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TomateAvion: React.FC = () => (
  <Short
    carpeta="tomateavion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.si, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.si, hasta: T.cabina, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cabina", desde: T.cabina, hasta: T.eso, render: (t0) => <Cabina t0={t0} /> },
      { nombre: "Nariz", desde: T.eso, hasta: T.salado, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Bajan", desde: T.salado, hasta: T.por, render: (t0) => <Bajan t0={t0} /> },
      { nombre: "Comida", desde: T.por, hasta: T.ademas, render: (t0) => <Comida t0={t0} /> },
      { nombre: "Ruido", desde: T.ademas, hasta: T.jugo2, render: (t0) => <Ruido t0={t0} /> },
      { nombre: "JugoTomate", desde: T.jugo2, hasta: T.eso2, render: (t0) => <JugoTomate t0={t0} /> },
      { nombre: "Cierre", desde: T.eso2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Humedad muy baja", T.seco, T.eso, C.cyan],
      ["Umami: el quinto sabor", T.umami2, T.eso2, C.orange],
    ]}
    tics={[0.6, T.cabina, T.tomate]}
  />
);
