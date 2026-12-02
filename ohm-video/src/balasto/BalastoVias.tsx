import narracion from "../../guion/balasto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  AguaLluvia,
  Bucle,
  Cierre,
  Gancho,
  Losa,
  Nombre,
  Peso,
  Traba,
  T,
} from "./Escenas";

export const DURACION_BALASTO_VIAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BalastoVias: React.FC = () => (
  <Short
    carpeta="balasto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rieles, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.rieles, hasta: T.balasto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.balasto, hasta: T.primero, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Peso", desde: T.primero, hasta: T.segundo, render: (t0) => <Peso t0={t0} /> },
      { nombre: "Traba", desde: T.segundo, hasta: T.tercero, render: (t0) => <Traba t0={t0} /> },
      { nombre: "AguaLluvia", desde: T.tercero, hasta: T.sin, render: (t0) => <AguaLluvia t0={t0} /> },
      { nombre: "Losa", desde: T.sin, hasta: T.eso, render: (t0) => <Losa t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Peso repartido, vía firme, agua fuera", T.tercero, T.sin, C.yellow],
      ["Alta velocidad: losas de concreto", T.concreto, T.eso, C.cyan],
    ]}
    tics={[0.6, T.balasto, T.traban]}
  />
);
