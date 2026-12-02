import narracion from "../../guion/salmon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Abanico,
  Bucle,
  Cierre,
  Gancho,
  Granja,
  Mar,
  Segura,
  T,
} from "./Escenas";

export const DURACION_SALMON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalmonTenido: React.FC = () => (
  <Short
    carpeta="salmon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.salvaje, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.salvaje, hasta: T.mar, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mar", desde: T.mar, hasta: T.granjas, render: (t0) => <Mar t0={t0} /> },
      { nombre: "Granja", desde: T.granjas, hasta: T.segura, render: (t0) => <Granja t0={t0} /> },
      { nombre: "Segura", desde: T.segura, hasta: T.catalogo2, render: (t0) => <Segura t0={t0} /> },
      { nombre: "Abanico", desde: T.catalogo2, hasta: T.sin2, render: (t0) => <Abanico t0={t0} /> },
      { nombre: "Cierre", desde: T.sin2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Astaxantina", T.astaxantina, T.granjas, C.yellow],
      ["Abanico de colores", T.abanico, T.sin2, C.cyan],
    ]}
    tics={[0.6, T.grisacea, T.abanico]}
  />
);
