import narracion from "../../guion/cebolladulce/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Picaydulce,
  E1Azufre,
  E2Sedoran,
  E3Cuarentami,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CEBOLLADULCE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CebollaDulce: React.FC = () => (
  <Short
    carpeta="cebolladulce"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.llorar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Picaydulce", desde: T.llorar, hasta: T.azucar, render: (t0) => <E0Picaydulce t0={t0} /> },
      { nombre: "E1Azufre", desde: T.azucar, hasta: T.doran, render: (t0) => <E1Azufre t0={t0} /> },
      { nombre: "E2Sedoran", desde: T.doran, hasta: T.yp, render: (t0) => <E2Sedoran t0={t0} /> },
      { nombre: "E3Cuarentami", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cuarentami t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["pica y dulce", T.llorar, T.azucar, C.purpleLight],
      ["azufre", T.azucar, T.doran, C.yellow],
      ["se doran", T.doran, T.yp, C.cyan],
      ["cuarenta minutos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.mermelada, T.picor, T.maillard, T.mienten]}
  />
);
