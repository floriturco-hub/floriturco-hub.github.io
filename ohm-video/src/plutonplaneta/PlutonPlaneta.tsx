import narracion from "../../guion/plutonplaneta/narracion.json";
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
  Enano,
  Eris,
  Gancho,
  Reglas,
  Sonda,
  T,
} from "./Escenas";

export const DURACION_PLUTONPLANETA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlutonPlaneta: React.FC = () => (
  <Short
    carpeta="plutonplaneta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.noveno, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.noveno, hasta: T.empezo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Eris", desde: T.empezo, hasta: T.union, render: (t0) => <Eris t0={t0} /> },
      { nombre: "Reglas", desde: T.union, hasta: T.comparte, render: (t0) => <Reglas t0={t0} /> },
      { nombre: "Enano", desde: T.comparte, hasta: T.yp, render: (t0) => <Enano t0={t0} /> },
      { nombre: "Sonda", desde: T.yp, hasta: T.eso, render: (t0) => <Sonda t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["degradado en 2006", T.noveno, T.empezo, C.purple],
      ["el problema de Eris", T.empezo, T.union, C.cyan],
      ["tres reglas", T.union, T.comparte, C.yellow],
      ["planeta enano", T.comparte, T.yp, C.orange],
      ["un corazón de hielo", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.degradaron, T.eris, T.limpiado, T.enano, T.corazon]}
  />
);
