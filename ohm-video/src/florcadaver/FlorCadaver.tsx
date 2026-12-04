import narracion from "../../guion/florcadaver/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calor,
  Cierre,
  Espera,
  Gancho,
  Polen,
  Trampa,
  T,
} from "./Escenas";

export const DURACION_FLORCADAVER_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FlorCadaver: React.FC = () => (
  <Short
    carpeta="florcadaver"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cadaver, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cadaver, hasta: T.crece, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Trampa", desde: T.crece, hasta: T.produce, render: (t0) => <Trampa t0={t0} /> },
      { nombre: "Calor", desde: T.produce, hasta: T.insectos, render: (t0) => <Calor t0={t0} /> },
      { nombre: "Polen", desde: T.insectos, hasta: T.yp, render: (t0) => <Polen t0={t0} /> },
      { nombre: "Espera", desde: T.yp, hasta: T.eso, render: (t0) => <Espera t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la flor cadáver", T.cadaver, T.crece, C.red],
      ["un olor a propósito", T.crece, T.produce, C.orange],
      ["calor de cuerpo", T.produce, T.insectos, C.red],
      ["mensajeros de polen", T.insectos, T.yp, C.yellow],
      ["años de espera", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.apestar, T.moscas, T.calienta, T.cubren, T.dias]}
  />
);
