import narracion from "../../guion/bacteriashumano/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E010a1,
  E1Sevolvioac,
  E2Unaauna,
  E3Uncalculov,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_BACTERIASHUMANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BacteriasHumano: React.FC = () => (
  <Short
    carpeta="bacteriashumano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.decadas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E010a1", desde: T.decadas, hasta: T.dieciseis, render: (t0) => <E010a1 t0={t0} /> },
      { nombre: "E1Sevolvioac", desde: T.dieciseis, hasta: T.una, render: (t0) => <E1Sevolvioac t0={t0} /> },
      { nombre: "E2Unaauna", desde: T.una, hasta: T.yp, render: (t0) => <E2Unaauna t0={t0} /> },
      { nombre: "E3Uncalculov", desde: T.yp, hasta: T.eso, render: (t0) => <E3Uncalculov t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿10 a 1?", T.decadas, T.dieciseis, C.purpleLight],
      ["se volvió a contar", T.dieciseis, T.una, C.yellow],
      ["una a una", T.una, T.yp, C.cyan],
      ["un cálculo viejo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.diez, T.intestino, T.doscientos, T.cuarenta]}
  />
);
