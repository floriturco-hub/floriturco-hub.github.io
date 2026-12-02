import narracion from "../../guion/gecko/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Atraccion,
  Bucle,
  Cierre,
  Gancho,
  Invento,
  Pelitos,
  Soltar,
  T,
} from "./Escenas";

export const DURACION_GECKO_TECHO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GeckoTecho: React.FC = () => (
  <Short
    carpeta="gecko"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pared, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pared, hasta: T.millones, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pelitos", desde: T.millones, hasta: T.superficie, render: (t0) => <Pelitos t0={t0} /> },
      { nombre: "Atraccion", desde: T.superficie, hasta: T.soltarse, render: (t0) => <Atraccion t0={t0} /> },
      { nombre: "Soltar", desde: T.soltarse, hasta: T.invento2, render: (t0) => <Soltar t0={t0} /> },
      { nombre: "Invento", desde: T.invento2, hasta: T.asi, render: (t0) => <Invento t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Millones de puntas que atraen", T.sostienen, T.soltarse, C.yellow],
      ["Lo copian robots espaciales", T.robots, T.asi, C.cyan],
    ]}
    tics={[0.6, T.puntas, T.sostienen]}
  />
);
