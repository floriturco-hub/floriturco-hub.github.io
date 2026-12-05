import narracion from "../../guion/relojderecha/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Siempreigu,
  E1Relojesdes,
  E2Lasombragi,
  E3Alreves,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RELOJDERECHA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RelojDerecha: React.FC = () => (
  <Short
    carpeta="relojderecha"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.agujas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Siempreigu", desde: T.agujas, hasta: T.mecanicos, render: (t0) => <E0Siempreigu t0={t0} /> },
      { nombre: "E1Relojesdes", desde: T.mecanicos, hasta: T.norte, render: (t0) => <E1Relojesdes t0={t0} /> },
      { nombre: "E2Lasombragi", desde: T.norte, hasta: T.yp, render: (t0) => <E2Lasombragi t0={t0} /> },
      { nombre: "E3Alreves", desde: T.yp, hasta: T.eso, render: (t0) => <E3Alreves t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["siempre igual", T.agujas, T.mecanicos, C.purpleLight],
      ["relojes de sol", T.mecanicos, T.norte, C.yellow],
      ["la sombra gira", T.norte, T.yp, C.cyan],
      ["al revés", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.lado, T.sombra, T.copiaron, T.izquierda]}
  />
);
