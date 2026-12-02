import narracion from "../../guion/hojaste/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Corrientes,
  Fondo,
  Gancho,
  Paredes,
  Remover,
  Rios,
  T,
} from "./Escenas";

export const DURACION_HOJAS_TE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HojasTe: React.FC = () => (
  <Short
    carpeta="hojaste"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.remueves, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Remover", desde: T.remueves, hasta: T.y, render: (t0) => <Remover t0={t0} /> },
      { nombre: "Bucle", desde: T.y, hasta: T.girar, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Paredes", desde: T.girar, hasta: T.pero, render: (t0) => <Paredes t0={t0} /> },
      { nombre: "Fondo", desde: T.pero, hasta: T.forma, render: (t0) => <Fondo t0={t0} /> },
      { nombre: "Corrientes", desde: T.forma, hasta: T.en, render: (t0) => <Corrientes t0={t0} /> },
      { nombre: "Rios", desde: T.en, hasta: T.fin, render: (t0) => <Rios t0={t0} /> },
    ]}
    etiquetas={[
      ["Fuerza centrífuga", T.paredes, T.pero, C.orange],
      ["Corriente secundaria", T.forma, T.en, C.cyan],
    ]}
    tics={[0.6, T.paras, T.forma]}
  />
);
