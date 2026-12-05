import narracion from "../../guion/velasoplar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Velavsbras,
  E1Ardeelvapo,
  E2Loarrastra,
  E3Carbonsoli,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_VELASOPLAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VelaSoplar: React.FC = () => (
  <Short
    carpeta="velasoplar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.soplas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Velavsbras", desde: T.soplas, hasta: T.tres, render: (t0) => <E0Velavsbras t0={t0} /> },
      { nombre: "E1Ardeelvapo", desde: T.tres, hasta: T.arrastras, render: (t0) => <E1Ardeelvapo t0={t0} /> },
      { nombre: "E2Loarrastra", desde: T.arrastras, hasta: T.yp, render: (t0) => <E2Loarrastra t0={t0} /> },
      { nombre: "E3Carbonsoli", desde: T.yp, hasta: T.eso, render: (t0) => <E3Carbonsoli t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["vela vs brasas", T.soplas, T.tres, C.purpleLight],
      ["arde el vapor", T.tres, T.arrastras, C.yellow],
      ["lo arrastras", T.arrastras, T.yp, C.cyan],
      ["carbón sólido", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.brasas, T.vapor, T.combustible, T.oxigeno]}
  />
);
