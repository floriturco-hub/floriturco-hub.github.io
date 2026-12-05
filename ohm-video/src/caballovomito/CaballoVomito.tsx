import narracion from "../../guion/caballovomito/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinsalida,
  E1Uncierre,
  E2Unsolosent,
  E3Colicos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CABALLOVOMITO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CaballoVomito: React.FC = () => (
  <Short
    carpeta="caballovomito"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estado, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinsalida", desde: T.estado, hasta: T.musculo, render: (t0) => <E0Sinsalida t0={t0} /> },
      { nombre: "E1Uncierre", desde: T.musculo, hasta: T.reflejo, render: (t0) => <E1Uncierre t0={t0} /> },
      { nombre: "E2Unsolosent", desde: T.reflejo, hasta: T.yp, render: (t0) => <E2Unsolosent t0={t0} /> },
      { nombre: "E3Colicos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Colicos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin salida", T.estado, T.musculo, C.purpleLight],
      ["un cierre", T.musculo, T.reflejo, C.yellow],
      ["un solo sentido", T.reflejo, T.yp, C.cyan],
      ["cólicos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.perro, T.aplasta, T.galopar, T.mortales]}
  />
);
