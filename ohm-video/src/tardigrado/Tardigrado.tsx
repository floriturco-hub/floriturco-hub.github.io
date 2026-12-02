import narracion from "../../guion/tardigrado/narracion.json";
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
  Espacio,
  Extremos,
  Gancho,
  Hogar,
  Luna,
  Tun,
  T,
} from "./Escenas";

export const DURACION_TARDIGRADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Tardigrado: React.FC = () => (
  <Short
    carpeta="tardigrado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.milimetro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.milimetro, hasta: T.tardigrado, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hogar", desde: T.tardigrado, hasta: T.secarse, render: (t0) => <Hogar t0={t0} /> },
      { nombre: "Tun", desde: T.secarse, hasta: T.absoluto, render: (t0) => <Tun t0={t0} /> },
      { nombre: "Extremos", desde: T.absoluto, hasta: T.y2007, render: (t0) => <Extremos t0={t0} /> },
      { nombre: "Espacio", desde: T.y2007, hasta: T.luna2, render: (t0) => <Espacio t0={t0} /> },
      { nombre: "Luna", desde: T.luna2, hasta: T.ese, render: (t0) => <Luna t0={t0} /> },
      { nombre: "Cierre", desde: T.ese, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Se seca y casi se detiene", T.detiene, T.absoluto, C.yellow],
      ["10 días en el espacio", T.revivieron, T.luna2, C.cyan],
    ]}
    tics={[0.6, T.encoge, T.estrello]}
  />
);
