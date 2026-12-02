import narracion from "../../guion/tiempovuela/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Adulto,
  Alargar,
  Bucle,
  Cierre,
  Gancho,
  Nino,
  Quinta,
  SinReloj,
  T,
} from "./Escenas";

export const DURACION_TIEMPO_VUELA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiempoVuela: React.FC = () => (
  <Short
    carpeta="tiempovuela"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nino, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nino, hasta: T.reloj, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "SinReloj", desde: T.reloj, hasta: T.nino2, render: (t0) => <SinReloj t0={t0} /> },
      { nombre: "Nino", desde: T.nino2, hasta: T.adulto, render: (t0) => <Nino t0={t0} /> },
      { nombre: "Adulto", desde: T.adulto, hasta: T.cinco, render: (t0) => <Adulto t0={t0} /> },
      { nombre: "Quinta", desde: T.cinco, hasta: T.alargarlo, render: (t0) => <Quinta t0={t0} /> },
      { nombre: "Alargar", desde: T.alargarlo, hasta: T.eso, render: (t0) => <Alargar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Menos recuerdos nuevos = más rápido", T.poco, T.cinco, C.yellow],
      ["Haz cosas nuevas", T.viaja, T.eso, C.cyan],
    ]}
    tics={[0.6, T.muchisimos, T.quinta]}
  />
);
