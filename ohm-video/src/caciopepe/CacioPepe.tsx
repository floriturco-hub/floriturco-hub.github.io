import narracion from "../../guion/caciopepe/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Almidon,
  Bucle,
  Cierre,
  Gancho,
  Premio,
  Proteinas,
  Receta,
  T,
} from "./Escenas";

export const DURACION_CACIOPEPE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CacioPepe: React.FC = () => (
  <Short
    carpeta="caciopepe"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cacio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cacio, hasta: T.pecorino, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Proteinas", desde: T.pecorino, hasta: T.almidon, render: (t0) => <Proteinas t0={t0} /> },
      { nombre: "Almidon", desde: T.almidon, hasta: T.m2025, render: (t0) => <Almidon t0={t0} /> },
      { nombre: "Premio", desde: T.m2025, hasta: T.sureceta, render: (t0) => <Premio t0={t0} /> },
      { nombre: "Receta", desde: T.sureceta, hasta: T.eso, render: (t0) => <Receta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Calor + proteínas = grumos", T.rompe, T.almidon, C.yellow],
      ["Ig Nobel de Física 2025", T.ig, T.sureceta, C.cyan],
    ]}
    tics={[0.6, T.grumos, T.ig]}
  />
);
