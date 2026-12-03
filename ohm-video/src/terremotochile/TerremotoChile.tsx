import narracion from "../../guion/terremotochile/narracion.json";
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
  Energia,
  Fecha,
  Gancho,
  Placas,
  Tsunami,
  T,
} from "./Escenas";

export const DURACION_TERREMOTOCHILE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TerremotoChile: React.FC = () => (
  <Short
    carpeta="terremotochile"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.chile, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.chile, hasta: T.mayo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Fecha", desde: T.mayo, hasta: T.frente, render: (t0) => <Fecha t0={t0} /> },
      { nombre: "Placas", desde: T.frente, hasta: T.suelo, render: (t0) => <Placas t0={t0} /> },
      { nombre: "Energia", desde: T.suelo, hasta: T.yt, render: (t0) => <Energia t0={t0} /> },
      { nombre: "Tsunami", desde: T.yt, hasta: T.eso, render: (t0) => <Tsunami t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Una placa se hunde bajo otra", T.hunde, T.solto, C.cyan],
      ["Cada punto: ~30 veces más energía", T.energia, T.yt, C.yellow],
    ]}
    tics={[0.6, T.magnitud, T.solto]}
  />
);
