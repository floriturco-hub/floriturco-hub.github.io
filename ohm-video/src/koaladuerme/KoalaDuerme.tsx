import narracion from "../../guion/koaladuerme/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Ahorro,
  Bebe,
  Bucle,
  Cierre,
  Digestion,
  Gancho,
  Hojas,
  T,
} from "./Escenas";

export const DURACION_KOALADUERME_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const KoalaDuerme: React.FC = () => (
  <Short
    carpeta="koaladuerme"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.puede, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.puede, hasta: T.hojas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hojas", desde: T.hojas, hasta: T.digiere, render: (t0) => <Hojas t0={t0} /> },
      { nombre: "Digestion", desde: T.digiere, hasta: T.ahorrar, render: (t0) => <Digestion t0={t0} /> },
      { nombre: "Ahorro", desde: T.ahorrar, hasta: T.yp, render: (t0) => <Ahorro t0={t0} /> },
      { nombre: "Bebe", desde: T.yp, hasta: T.eso, render: (t0) => <Bebe t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["hasta 20 horas de sueño", T.puede, T.hojas, C.purple],
      ["una dieta difícil", T.hojas, T.digiere, C.red],
      ["digestión lenta", T.digiere, T.ahorrar, C.cyan],
      ["modo ahorro", T.ahorrar, T.yp, C.yellow],
      ["¿y el bebé?", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.veinte, T.toxicas, T.bacterias, T.rama, T.heces]}
  />
);
