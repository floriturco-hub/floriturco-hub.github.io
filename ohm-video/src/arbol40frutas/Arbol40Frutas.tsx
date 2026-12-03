import narracion from "../../guion/arbol40frutas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Artista,
  Bucle,
  Cierre,
  Flores,
  Gancho,
  Injerto,
  T,
} from "./Escenas";

export const DURACION_ARBOL40FRUTAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Arbol40Frutas: React.FC = () => (
  <Short
    carpeta="arbol40frutas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estados, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.estados, hasta: T.artista, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Artista", desde: T.artista, hasta: T.primavera, render: (t0) => <Artista t0={t0} /> },
      { nombre: "Flores", desde: T.primavera, hasta: T.yc, render: (t0) => <Flores t0={t0} /> },
      { nombre: "Injerto", desde: T.yc, hasta: T.eso, render: (t0) => <Injerto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["40 variedades en un solo árbol", T.hueso, T.primavera, C.yellow],
      ["Injerto: una yema en un corte", T.amarra, T.eso, C.cyan],
    ]}
    tics={[0.6, T.junto, T.une]}
  />
);
