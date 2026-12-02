import narracion from "../../guion/canocristales/narracion.json";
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
  Colores,
  Gancho,
  Lugar,
  Meses,
  Planta,
  Sol,
  T,
} from "./Escenas";

export const DURACION_CANO_CRISTALES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CanoCristales: React.FC = () => (
  <Short
    carpeta="canocristales"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colombia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.colombia, hasta: T.cano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lugar", desde: T.cano, hasta: T.tenida, render: (t0) => <Lugar t0={t0} /> },
      { nombre: "Planta", desde: T.tenida, hasta: T.clara, render: (t0) => <Planta t0={t0} /> },
      { nombre: "Sol", desde: T.clara, hasta: T.amarillo2, render: (t0) => <Sol t0={t0} /> },
      { nombre: "Colores", desde: T.amarillo2, hasta: T.verlo2, render: (t0) => <Colores t0={t0} /> },
      { nombre: "Meses", desde: T.verlo2, hasta: T.eso, render: (t0) => <Meses t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Una planta que solo vive aquí", T.zona, T.clara, C.red],
      ["De junio a noviembre", T.noviembre, T.eso, C.yellow],
    ]}
    tics={[0.6, T.meta, T.intenso]}
  />
);
