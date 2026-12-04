import narracion from "../../guion/huellaluna/narracion.json";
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
  Gancho,
  Objetos,
  Polvo,
  Sin,
  T,
} from "./Escenas";

export const DURACION_HUELLALUNA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuellaLuna: React.FC = () => (
  <Short
    carpeta="huellaluna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dejaron, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dejaron, hasta: T.viento, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sin", desde: T.viento, hasta: T.polvo, render: (t0) => <Sin t0={t0} /> },
      { nombre: "Polvo", desde: T.polvo, hasta: T.yp, render: (t0) => <Polvo t0={t0} /> },
      { nombre: "Objetos", desde: T.yp, hasta: T.eso, render: (t0) => <Objetos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["siguen ahí", T.dejaron, T.viento, C.cyan],
      ["nada que la borre", T.viento, T.polvo, C.yellow],
      ["un polvo que se traba", T.polvo, T.yp, C.orange],
      ["lo que dejaron", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.cincuenta, T.aire, T.traban, T.espejos]}
  />
);
