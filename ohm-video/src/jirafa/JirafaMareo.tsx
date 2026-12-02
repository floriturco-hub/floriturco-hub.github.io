import narracion from "../../guion/jirafa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agacha,
  Bucle,
  Cierre,
  Gancho,
  Levanta,
  Medias,
  Presion,
  T,
} from "./Escenas";

export const DURACION_JIRAFA_MAREO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JirafaMareo: React.FC = () => (
  <Short
    carpeta="jirafa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.metros, hasta: T.cerebro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Presion", desde: T.cerebro, hasta: T.agachar, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Agacha", desde: T.agachar, hasta: T.levantarse, render: (t0) => <Agacha t0={t0} /> },
      { nombre: "Levanta", desde: T.levantarse, hasta: T.medias2, render: (t0) => <Levanta t0={t0} /> },
      { nombre: "Medias", desde: T.medias2, hasta: T.eso, render: (t0) => <Medias t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Presión arterial: el doble", T.doble, T.agachar, C.red],
      ["Válvulas que frenan la sangre", T.frenan, T.levantarse, C.yellow],
    ]}
    tics={[0.6, T.doble, T.frenan]}
  />
);
