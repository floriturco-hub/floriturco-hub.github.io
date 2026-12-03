import narracion from "../../guion/gpsrelatividad/narracion.json";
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
  Desvio,
  Gancho,
  Relojes,
  Senal,
  Suma,
  T,
} from "./Escenas";

export const DURACION_GPSRELATIVIDAD_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GpsRelatividad: React.FC = () => (
  <Short
    carpeta="gpsrelatividad"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mapa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mapa, hasta: T.satelites, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Senal", desde: T.satelites, hasta: T.rapido, render: (t0) => <Senal t0={t0} /> },
      { nombre: "Relojes", desde: T.rapido, hasta: T.sumando, render: (t0) => <Relojes t0={t0} /> },
      { nombre: "Suma", desde: T.sumando, hasta: T.yp, render: (t0) => <Suma t0={t0} /> },
      { nombre: "Desvio", desde: T.yp, hasta: T.eso, render: (t0) => <Desvio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Velocidad atrasa, gravedad adelanta", T.lento, T.sumando, C.cyan],
      ["+38 µs al día: 10 km de error", T.treinta, T.eso, C.yellow],
    ]}
    tics={[0.6, T.debil, T.diez]}
  />
);
