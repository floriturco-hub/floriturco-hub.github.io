import narracion from "../../guion/medallaoro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bronce,
  Bucle,
  Cierre,
  Gancho,
  Normas,
  Paris,
  Puro,
  T,
} from "./Escenas";

export const DURACION_MEDALLAORO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MedallaOro: React.FC = () => (
  <Short
    carpeta="medallaoro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.olimpica, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.olimpica, hasta: T.normas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Normas", desde: T.normas, hasta: T.paris, render: (t0) => <Normas t0={t0} /> },
      { nombre: "Paris", desde: T.paris, hasta: T.bronce, render: (t0) => <Paris t0={t0} /> },
      { nombre: "Bronce", desde: T.bronce, hasta: T.yp, render: (t0) => <Bronce t0={t0} /> },
      { nombre: "Puro", desde: T.yp, hasta: T.eso, render: (t0) => <Puro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["casi toda de plata", T.olimpica, T.normas, C.yellow],
      ["la receta oficial", T.normas, T.paris, C.cyan],
      ["París 2024", T.paris, T.bronce, C.orange],
      ["el bronce", T.bronce, T.yp, C.red],
      ["Estocolmo 1912", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.plata, T.noventa, T.hierro, T.cobre, T.estocolmo]}
  />
);
