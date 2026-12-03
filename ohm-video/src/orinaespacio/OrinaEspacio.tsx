import narracion from "../../guion/orinaespacio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bano,
  Bucle,
  Cafe,
  Cierre,
  Gancho,
  Recicla,
  T,
} from "./Escenas";

export const DURACION_ORINAESPACIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OrinaEspacio: React.FC = () => (
  <Short
    carpeta="orinaespacio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.espacio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.espacio, hasta: T.estacion, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Bano", desde: T.estacion, hasta: T.pero, render: (t0) => <Bano t0={t0} /> },
      { nombre: "Recicla", desde: T.pero, hasta: T.yc, render: (t0) => <Recicla t0={t0} /> },
      { nombre: "Cafe", desde: T.yc, hasta: T.asi, render: (t0) => <Cafe t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un baño que aspira", T.ventilador, T.pero, C.cyan],
      ["La orina vuelve a ser agua", T.potable, T.yc, C.yellow],
    ]}
    tics={[0.6, T.ventilador, T.potable]}
  />
);
