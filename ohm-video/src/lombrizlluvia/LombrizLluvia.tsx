import narracion from "../../guion/lombrizlluvia/narracion.json";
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
  Estaca,
  Gancho,
  Mito,
  Piel,
  Topo,
  T,
} from "./Escenas";

export const DURACION_LOMBRIZLLUVIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LombrizLluvia: React.FC = () => (
  <Short
    carpeta="lombrizlluvia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aguacero, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aguacero, hasta: T.creia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.creia, hasta: T.respiran, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Piel", desde: T.respiran, hasta: T.golpeteo, render: (t0) => <Piel t0={t0} /> },
      { nombre: "Topo", desde: T.golpeteo, hasta: T.yp, render: (t0) => <Topo t0={t0} /> },
      { nombre: "Estaca", desde: T.yp, hasta: T.eso, render: (t0) => <Estaca t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["aparecen por todas partes", T.aguacero, T.creia, C.cyan],
      ["el mito del ahogo", T.creia, T.respiran, C.red],
      ["respiran por la piel", T.respiran, T.golpeteo, C.yellow],
      ["¿viene un topo?", T.golpeteo, T.yp, C.orange],
      ["la estaca vibradora", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.lombrices, T.aguantan, T.viajar, T.topo, T.vibre]}
  />
);
