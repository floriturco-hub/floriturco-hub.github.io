import narracion from "../../guion/titanlagos/narracion.json";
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
  Dron,
  Frio,
  Gancho,
  Metano,
  Mundo,
  T,
} from "./Escenas";

export const DURACION_TITANLAGOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TitanLagos: React.FC = () => (
  <Short
    carpeta="titanlagos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.titan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.titan, hasta: T.frio, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Frio", desde: T.frio, hasta: T.llueve, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Metano", desde: T.llueve, hasta: T.nubes, render: (t0) => <Metano t0={t0} /> },
      { nombre: "Mundo", desde: T.nubes, hasta: T.yp, render: (t0) => <Mundo t0={t0} /> },
      { nombre: "Dron", desde: T.yp, hasta: T.eso, render: (t0) => <Dron t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ríos, lluvia y mares", T.titan, T.frio, C.orange],
      ["el agua es roca", T.frio, T.llueve, C.cyan],
      ["lluvia de combustible", T.llueve, T.nubes, C.orange],
      ["como la Tierra", T.nubes, T.yp, C.yellow],
      ["Dragonfly", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.lluvia, T.roca, T.metano, T.unico, T.dron]}
  />
);
