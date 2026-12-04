import narracion from "../../guion/arbolanillos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capa,
  Cierre,
  Clima,
  Estaciones,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARBOLANILLOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArbolAnillos: React.FC = () => (
  <Short
    carpeta="arbolanillos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tronco, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tronco, hasta: T.cada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Capa", desde: T.cada, hasta: T.primavera, render: (t0) => <Capa t0={t0} /> },
      { nombre: "Estaciones", desde: T.primavera, hasta: T.yp, render: (t0) => <Estaciones t0={t0} /> },
      { nombre: "Clima", desde: T.yp, hasta: T.eso, render: (t0) => <Clima t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["círculos dentro de círculos", T.tronco, T.cada, C.orange],
      ["una capa por año", T.cada, T.primavera, C.yellow],
      ["clara y oscura", T.primavera, T.yp, C.orange],
      ["un diario del clima", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.circulos, T.capa, T.oscura, T.sequia, T.miles]}
  />
);
