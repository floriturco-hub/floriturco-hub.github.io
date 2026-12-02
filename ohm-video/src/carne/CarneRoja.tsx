import narracion from "../../guion/carne/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Adentro,
  Bucle,
  Cierre,
  Colores,
  Empaques,
  Gancho,
  Jugo,
  Mioglobina,
  T,
} from "./Escenas";

export const DURACION_CARNE_ROJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CarneRoja: React.FC = () => (
  <Short
    carpeta="carne"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.compras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.compras, hasta: T.sangre, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mioglobina", desde: T.sangre, hasta: T.sin, render: (t0) => <Mioglobina t0={t0} /> },
      { nombre: "Colores", desde: T.sin, hasta: T.vacio, render: (t0) => <Colores t0={t0} /> },
      { nombre: "Empaques", desde: T.vacio, hasta: T.jugo, render: (t0) => <Empaques t0={t0} /> },
      { nombre: "Jugo", desde: T.jugo, hasta: T.adentro, render: (t0) => <Jugo t0={t0} /> },
      { nombre: "Adentro", desde: T.adentro, hasta: T.eso, render: (t0) => <Adentro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mioglobina: morada sin O₂, roja con O₂", T.roja2, T.vacio, C.red],
      ["El O₂ no llega al centro", T.centro, T.eso, C.cyan],
    ]}
    tics={[0.6, T.morada, T.roja2]}
  />
);
