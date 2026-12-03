import narracion from "../../guion/hormigaagriculto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Antibiotico,
  Bucle,
  Cierre,
  Gancho,
  Hojas,
  Huerto,
  Millones,
  T,
} from "./Escenas";

export const DURACION_HORMIGAAGRICULTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HormigaAgricultora: React.FC = () => (
  <Short
    carpeta="hormigaagriculto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.selvas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.selvas, hasta: T.cortadoras, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hojas", desde: T.cortadoras, hasta: T.camaras, render: (t0) => <Hojas t0={t0} /> },
      { nombre: "Huerto", desde: T.camaras, hasta: T.millones, render: (t0) => <Huerto t0={t0} /> },
      { nombre: "Millones", desde: T.millones, hasta: T.ya, render: (t0) => <Millones t0={t0} /> },
      { nombre: "Antibiotico", desde: T.ya, hasta: T.eso, render: (t0) => <Antibiotico t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cultivan un hongo con las hojas", T.colonia, T.millones, C.yellow],
      ["Bacterias que fabrican antibióticos", T.fumigan, T.eso, C.cyan],
    ]}
    tics={[0.6, T.siembran, T.fumigan]}
  />
);
