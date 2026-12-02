import narracion from "../../guion/pororoca/narracion.json";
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
  Luna,
  Nombre,
  Ola,
  Surf,
  T,
} from "./Escenas";

export const DURACION_POROROCA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Pororoca: React.FC = () => (
  <Short
    carpeta="pororoca"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.amazonas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.amazonas, hasta: T.pororoca, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.pororoca, hasta: T.desembocadura, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Luna", desde: T.desembocadura, hasta: T.fuerza, render: (t0) => <Luna t0={t0} /> },
      { nombre: "Ola", desde: T.fuerza, hasta: T.surfistas, render: (t0) => <Ola t0={t0} /> },
      { nombre: "Surf", desde: T.surfistas, hasta: T.asi, render: (t0) => <Surf t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mareas fuertes: luna llena o nueva", T.atlantico, T.fuerza, C.cyan],
      ["Récord: 12 km surfeando", T.doce, T.asi, C.yellow],
    ]}
    tics={[0.6, T.estruendo, T.empuja]}
  />
);
