import narracion from "../../guion/estrellamar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Bucle,
  Cierre,
  Come,
  Gancho,
  Nervios,
  Regenera,
  T,
} from "./Escenas";

export const DURACION_ESTRELLAMAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstrellaMar: React.FC = () => (
  <Short
    carpeta="estrellamar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estrella, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.estrella, hasta: T.anillo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nervios", desde: T.anillo, hasta: T.bombea, render: (t0) => <Nervios t0={t0} /> },
      { nombre: "Agua", desde: T.bombea, hasta: T.pierde, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Regenera", desde: T.pierde, hasta: T.yp, render: (t0) => <Regenera t0={t0} /> },
      { nombre: "Come", desde: T.yp, hasta: T.eso, render: (t0) => <Come t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin cerebro ni sangre", T.estrella, T.anillo, C.cyan],
      ["un anillo de nervios", T.anillo, T.bombea, C.yellow],
      ["agua en vez de sangre", T.bombea, T.pierde, C.purple],
      ["brazos que vuelven a crecer", T.pierde, T.yp, C.orange],
      ["el estómago por fuera", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.caza, T.brazo, T.ojo, T.regenerar, T.estomago]}
  />
);
