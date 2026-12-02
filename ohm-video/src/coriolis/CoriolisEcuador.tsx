import narracion from "../../guion/coriolis/narracion.json";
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
  Debil,
  Forma,
  Gancho,
  Huracanes,
  Truco,
  T,
} from "./Escenas";

export const DURACION_CORIOLIS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CoriolisEcuador: React.FC = () => (
  <Short
    carpeta="coriolis"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.efecto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Huracanes", desde: T.efecto, hasta: T.debil, render: (t0) => <Huracanes t0={t0} /> },
      { nombre: "Debil", desde: T.debil, hasta: T.lavamanos, render: (t0) => <Debil t0={t0} /> },
      { nombre: "Forma", desde: T.lavamanos, hasta: T.truco2, render: (t0) => <Forma t0={t0} /> },
      { nombre: "Truco", desde: T.truco2, hasta: T.no, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.no, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Efecto Coriolis", T.efecto, T.debil, C.cyan],
      ["Truco para turistas", T.disimulo, T.no, C.orange],
    ]}
    tics={[0.6, T.huracanes, T.disimulo]}
  />
);
