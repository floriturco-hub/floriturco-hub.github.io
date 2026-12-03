import narracion from "../../guion/nazcalineas/narracion.json";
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
  Duran,
  Gancho,
  IA,
  Tecnica,
  T,
} from "./Escenas";

export const DURACION_NAZCALINEAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NazcaLineas: React.FC = () => (
  <Short
    carpeta="nazcalineas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peru, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peru, hasta: T.lineas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tecnica", desde: T.lineas, hasta: T.yp, render: (t0) => <Tecnica t0={t0} /> },
      { nombre: "Duran", desde: T.yp, hasta: T.yt, render: (t0) => <Duran t0={t0} /> },
      { nombre: "IA", desde: T.yt, hasta: T.eso, render: (t0) => <IA t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Piedras apartadas, tierra clara", T.clara, T.yp, C.yellow],
      ["Una IA halló más de 300", T.nuevas, T.eso, C.cyan],
    ]}
    tics={[0.6, T.clara, T.nuevas]}
  />
);
