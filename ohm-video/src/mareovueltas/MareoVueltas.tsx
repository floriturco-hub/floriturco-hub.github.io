import narracion from "../../guion/mareovueltas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bailarinas,
  Bucle,
  Cierre,
  Gancho,
  Inercia,
  Oido,
  T,
} from "./Escenas";

export const DURACION_MAREOVUELTAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MareoVueltas: React.FC = () => (
  <Short
    carpeta="mareovueltas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vueltas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.vueltas, hasta: T.oido, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Oido", desde: T.oido, hasta: T.rato, render: (t0) => <Oido t0={t0} /> },
      { nombre: "Inercia", desde: T.rato, hasta: T.yp, render: (t0) => <Inercia t0={t0} /> },
      { nombre: "Bailarinas", desde: T.yp, hasta: T.eso, render: (t0) => <Bailarinas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Canales del oído", T.tubitos, T.rato, C.cyan],
      ["Inercia", T.rato, T.yp, C.purple],
    ]}
    tics={[0.6, T.pelitos, T.choque]}
  />
);
