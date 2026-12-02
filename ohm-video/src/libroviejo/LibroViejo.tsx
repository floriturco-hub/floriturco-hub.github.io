import narracion from "../../guion/libroviejo/narracion.json";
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
  Gases,
  Londres,
  Papel,
  Tiempo,
  Vainilla,
  T,
} from "./Escenas";

export const DURACION_LIBRO_VIEJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LibroViejo: React.FC = () => (
  <Short
    carpeta="libroviejo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.decadas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.decadas, hasta: T.madera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Papel", desde: T.madera, hasta: T.luz, render: (t0) => <Papel t0={t0} /> },
      { nombre: "Tiempo", desde: T.luz, hasta: T.gases, render: (t0) => <Tiempo t0={t0} /> },
      { nombre: "Gases", desde: T.gases, hasta: T.londres, render: (t0) => <Gases t0={t0} /> },
      { nombre: "Londres", desde: T.londres, hasta: T.vainilla2, render: (t0) => <Londres t0={t0} /> },
      { nombre: "Vainilla", desde: T.vainilla2, hasta: T.asi, render: (t0) => <Vainilla t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Se rompen y sueltan gases", T.gases, T.londres, C.orange],
      ["Lignina ≈ vainillina", T.vainillina, T.asi, C.yellow],
    ]}
    tics={[0.6, T.descomponen, T.vainillina]}
  />
);
