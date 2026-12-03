import narracion from "../../guion/lenguarana/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Blanda,
  Bucle,
  Choque,
  Cierre,
  Gancho,
  Resorte,
  Saliva,
  T,
} from "./Escenas";

export const DURACION_LENGUARANA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LenguaRana: React.FC = () => (
  <Short
    carpeta="lenguarana"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lengua, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.lengua, hasta: T.estados, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Blanda", desde: T.estados, hasta: T.chocar, render: (t0) => <Blanda t0={t0} /> },
      { nombre: "Choque", desde: T.chocar, hasta: T.volver, render: (t0) => <Choque t0={t0} /> },
      { nombre: "Resorte", desde: T.volver, hasta: T.ys, render: (t0) => <Resorte t0={t0} /> },
      { nombre: "Saliva", desde: T.ys, hasta: T.asi, render: (t0) => <Saliva t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Lengua 10 veces más blanda", T.cerebro, T.volver, C.cyan],
      ["Saliva que se vuelve pegamento", T.espesa, T.asi, C.yellow],
    ]}
    tics={[0.6, T.aplasta, T.espesa]}
  />
);
