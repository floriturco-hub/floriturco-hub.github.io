import narracion from "../../guion/globofuego/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  AguaCalor,
  Aire,
  Cierre,
  ConAgua,
  Estalla,
  Gancho,
  Papel,
  T,
} from "./Escenas";

export const DURACION_GLOBO_FUEGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GloboFuego: React.FC = () => (
  <Short
    carpeta="globofuego"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.llama, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Estalla", desde: T.llama, hasta: T.agua, render: (t0) => <Estalla t0={t0} /> },
      { nombre: "ConAgua", desde: T.agua, hasta: T.aire, render: (t0) => <ConAgua t0={t0} /> },
      { nombre: "Aire", desde: T.aire, hasta: T.agua2, render: (t0) => <Aire t0={t0} /> },
      { nombre: "AguaCalor", desde: T.agua2, hasta: T.papel2, render: (t0) => <AguaCalor t0={t0} /> },
      { nombre: "Papel", desde: T.papel2, hasta: T.eso, render: (t0) => <Papel t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El agua absorbe el calor", T.muchisimo, T.papel2, C.cyan],
      ["Papel con agua: sin fuego", T.quema, T.eso, C.yellow],
    ]}
    tics={[0.6, T.estalla, T.atraviesa]}
  />
);
