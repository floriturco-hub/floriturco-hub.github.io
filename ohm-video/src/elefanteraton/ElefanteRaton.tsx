import narracion from "../../guion/elefanteraton/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Abejas,
  Bucle,
  Cierre,
  Gancho,
  Prueba,
  T,
} from "./Escenas";

export const DURACION_ELEFANTERATON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ElefanteRaton: React.FC = () => (
  <Short
    carpeta="elefanteraton"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dibujos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dibujos, hasta: T.investigadores, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Prueba", desde: T.investigadores, hasta: T.yp, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Abejas", desde: T.yp, hasta: T.eso, render: (t0) => <Abejas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ven mal", T.ven, T.yp, C.cyan],
      ["Temen a las abejas", T.abejas, T.eso, C.yellow],
    ]}
    tics={[0.6, T.aparto, T.abejas]}
  />
);
