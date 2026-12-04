import narracion from "../../guion/ojeras/narracion.json";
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
  Edad,
  Gancho,
  Ninos,
  Piel,
  T,
} from "./Escenas";

export const DURACION_OJERAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Ojeras: React.FC = () => (
  <Short
    carpeta="ojeras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aparecen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aparecen, hasta: T.piel, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Piel", desde: T.piel, hasta: T.mal, render: (t0) => <Piel t0={t0} /> },
      { nombre: "Edad", desde: T.mal, hasta: T.yp, render: (t0) => <Edad t0={t0} /> },
      { nombre: "Ninos", desde: T.yp, hasta: T.eso, render: (t0) => <Ninos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no solo por dormir poco", T.aparecen, T.piel, C.purple],
      ["la piel más fina", T.piel, T.mal, C.cyan],
      ["dormir mal y la edad", T.mal, T.yp, C.orange],
      ["¿y los niños?", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.duermes, T.milimetro, T.hincha, T.heredan]}
  />
);
