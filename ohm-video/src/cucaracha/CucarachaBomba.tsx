import narracion from "../../guion/cucaracha/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Celulas,
  Cerca,
  Cierre,
  Dosis,
  Gancho,
  Insectos,
  Lejos,
  T,
} from "./Escenas";

export const DURACION_CUCARACHA_BOMBA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CucarachaBomba: React.FC = () => (
  <Short
    carpeta="cucaracha"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.guerra, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.guerra, hasta: T.explosion, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cerca", desde: T.explosion, hasta: T.lejos, render: (t0) => <Cerca t0={t0} /> },
      { nombre: "Lejos", desde: T.lejos, hasta: T.celulas, render: (t0) => <Lejos t0={t0} /> },
      { nombre: "Celulas", desde: T.celulas, hasta: T.aguantan, render: (t0) => <Celulas t0={t0} /> },
      { nombre: "Dosis", desde: T.aguantan, hasta: T.insecto2, render: (t0) => <Dosis t0={t0} /> },
      { nombre: "Insectos", desde: T.insecto2, hasta: T.solo, render: (t0) => <Insectos t0={t0} /> },
      { nombre: "Cierre", desde: T.solo, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Aguantan ~10 veces más radiación", T.diez, T.insecto2, C.orange],
      ["Avispas: cientos de veces más", T.cientos, T.solo, C.cyan],
    ]}
    tics={[0.6, T.onda, T.cientos]}
  />
);
