import narracion from "../../guion/uyuni/narracion.json";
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
  Espejo,
  Gancho,
  Nombre,
  Plano,
  Satelite,
  T,
} from "./Escenas";

export const DURACION_UYUNI_ESPEJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UyuniEspejo: React.FC = () => (
  <Short
    carpeta="uyuni"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bolivia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bolivia, hasta: T.uyuni, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.uyuni, hasta: T.plano, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Plano", desde: T.plano, hasta: T.lluvias, render: (t0) => <Plano t0={t0} /> },
      { nombre: "Espejo", desde: T.lluvias, hasta: T.usa2, render: (t0) => <Espejo t0={t0} /> },
      { nombre: "Satelite", desde: T.usa2, hasta: T.asi, render: (t0) => <Satelite t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Desnivel: menos de 1 metro", T.metro2, T.lluvias, C.cyan],
      ["Calibra satélites", T.calibrar, T.asi, C.yellow],
    ]}
    tics={[0.6, T.uyuni, T.calibrar]}
  />
);
