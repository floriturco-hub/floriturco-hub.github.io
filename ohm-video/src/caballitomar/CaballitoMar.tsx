import narracion from "../../guion/caballitomar/narracion.json";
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
  Cortejo,
  Crias,
  Cuidado,
  Gancho,
  Parto,
  T,
} from "./Escenas";

export const DURACION_CABALLITOMAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CaballitoMar: React.FC = () => (
  <Short
    carpeta="caballitomar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caballitos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.caballitos, hasta: T.baile, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cortejo", desde: T.baile, hasta: T.fecunda, render: (t0) => <Cortejo t0={t0} /> },
      { nombre: "Cuidado", desde: T.fecunda, hasta: T.semanas, render: (t0) => <Cuidado t0={t0} /> },
      { nombre: "Parto", desde: T.semanas, hasta: T.yp, render: (t0) => <Parto t0={t0} /> },
      { nombre: "Crias", desde: T.yp, hasta: T.eso, render: (t0) => <Crias t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el macho da a luz", T.caballitos, T.baile, C.cyan],
      ["el baile y la bolsa", T.baile, T.fecunda, C.purple],
      ["una bolsa que cuida", T.fecunda, T.semanas, C.yellow],
      ["el parto", T.semanas, T.yp, C.orange],
      ["¿cuántas nacen?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.macho, T.bolsa, T.placenta, T.contracciones, T.mil]}
  />
);
