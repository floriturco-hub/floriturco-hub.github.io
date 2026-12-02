import narracion from "../../guion/termofalso/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Central,
  Cierre,
  Encuesta,
  Gancho,
  Oficina,
  Placebo,
  Quejas,
  Ruidito,
  T,
} from "./Escenas";

export const DURACION_TERMOSTATO_FALSO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TermostatoFalso: React.FC = () => (
  <Short
    carpeta="termofalso"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.oficinas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Oficina", desde: T.oficinas, hasta: T.encuesta, render: (t0) => <Oficina t0={t0} /> },
      { nombre: "Encuesta", desde: T.encuesta, hasta: T.central, render: (t0) => <Encuesta t0={t0} /> },
      { nombre: "Central", desde: T.central, hasta: T.funciona, render: (t0) => <Central t0={t0} /> },
      { nombre: "Placebo", desde: T.funciona, hasta: T.ruidito, render: (t0) => <Placebo t0={t0} /> },
      { nombre: "Ruidito", desde: T.ruidito, hasta: T.quejas, render: (t0) => <Ruidito t0={t0} /> },
      { nombre: "Quejas", desde: T.quejas, hasta: T.este2, render: (t0) => <Quejas t0={t0} /> },
      { nombre: "Cierre", desde: T.este2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["72 % de los técnicos", T.falsos, T.central, C.yellow],
      ["Efecto placebo", T.placebo, T.ruidito, C.cyan],
    ]}
    tics={[0.6, T.conectado, T.rueda]}
  />
);
