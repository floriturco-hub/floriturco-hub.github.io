import narracion from "../../guion/bambucrece/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Celulas,
  Cierre,
  Gancho,
  Hierba,
  Telescopio,
  T,
} from "./Escenas";

export const DURACION_BAMBUCRECE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BambuCrece: React.FC = () => (
  <Short
    carpeta="bambucrece"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bambu, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bambu, hasta: T.cuatro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hierba", desde: T.cuatro, hasta: T.brote, render: (t0) => <Hierba t0={t0} /> },
      { nombre: "Telescopio", desde: T.brote, hasta: T.yp, render: (t0) => <Telescopio t0={t0} /> },
      { nombre: "Celulas", desde: T.yp, hasta: T.eso, render: (t0) => <Celulas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Casi un metro al día", T.metro, T.cuatro, C.yellow],
      ["Células que se llenan de agua", T.agua, T.eso, C.cyan],
    ]}
    tics={[0.6, T.telescopio, T.tramos]}
  />
);
