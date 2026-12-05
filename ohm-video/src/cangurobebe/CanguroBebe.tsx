import narracion from "../../guion/cangurobebe/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Enunacucha,
  E1Unagominol,
  E2Trepasolo,
  E3Dosleches,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CANGUROBEBE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CanguroBebe: React.FC = () => (
  <Short
    carpeta="cangurobebe"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Enunacucha", desde: T.metros, hasta: T.mes, render: (t0) => <E0Enunacucha t0={t0} /> },
      { nombre: "E1Unagominol", desde: T.mes, hasta: T.trepa, render: (t0) => <E1Unagominol t0={t0} /> },
      { nombre: "E2Trepasolo", desde: T.trepa, hasta: T.yp, render: (t0) => <E2Trepasolo t0={t0} /> },
      { nombre: "E3Dosleches", desde: T.yp, hasta: T.eso, render: (t0) => <E3Dosleches t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["en una cucharilla", T.metros, T.mes, C.purpleLight],
      ["una gominola", T.mes, T.trepa, C.yellow],
      ["trepa solo", T.trepa, T.yp, C.cyan],
      ["dos leches", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cucharilla, T.gramo, T.seis, T.distinta]}
  />
);
