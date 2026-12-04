import narracion from "../../guion/fiebre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Causa,
  Cierre,
  Escalofrios,
  Gancho,
  Termostato,
  Ventaja,
  T,
} from "./Escenas";

export const DURACION_FIEBRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Fiebre: React.FC = () => (
  <Short
    carpeta="fiebre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.enfermas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.enfermas, hasta: T.microbios, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Causa", desde: T.microbios, hasta: T.infeccion, render: (t0) => <Causa t0={t0} /> },
      { nombre: "Termostato", desde: T.infeccion, hasta: T.calor, render: (t0) => <Termostato t0={t0} /> },
      { nombre: "Ventaja", desde: T.calor, hasta: T.yp, render: (t0) => <Ventaja t0={t0} /> },
      { nombre: "Escalofrios", desde: T.yp, hasta: T.eso, render: (t0) => <Escalofrios t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sube a propósito", T.enfermas, T.microbios, C.red],
      ["la provoca tu cuerpo", T.microbios, T.infeccion, C.orange],
      ["el termostato del cerebro", T.infeccion, T.calor, C.yellow],
      ["el calor como arma", T.calor, T.yp, C.cyan],
      ["¿y los escalofríos?", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.proposito, T.cuerpo, T.nueve, T.rapido, T.tiemblas]}
  />
);
