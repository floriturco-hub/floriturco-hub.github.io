import narracion from "../../guion/tostada/narracion.json";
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
  Gira,
  Matthews,
  MesaAlta,
  T,
} from "./Escenas";

export const DURACION_TOSTADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TostadaCae: React.FC = () => (
  <Short
    carpeta="tostada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tostada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tostada, hasta: T.suerte, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gira", desde: T.suerte, hasta: T.fisico, render: (t0) => <Gira t0={t0} /> },
      { nombre: "Matthews", desde: T.fisico, hasta: T.mesa2, render: (t0) => <Matthews t0={t0} /> },
      { nombre: "MesaAlta", desde: T.mesa2, hasta: T.eso, render: (t0) => <MesaAlta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Media vuelta en 75 cm", T.media, T.fisico, C.yellow],
      ["Ig Nobel 1996", T.premio, T.mesa2, C.cyan],
    ]}
    tics={[0.6, T.girar, T.metros]}
  />
);
