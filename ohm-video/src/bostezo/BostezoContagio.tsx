import narracion from "../../guion/bostezo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bebes,
  Bucle,
  Cierre,
  Familia,
  Gancho,
  PerroBostezo,
  Real,
  T,
} from "./Escenas";

export const DURACION_BOSTEZO_CONTAGIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BostezoContagio: React.FC = () => (
  <Short
    carpeta="bostezo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.alguien, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.alguien, hasta: T.sabe, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Real", desde: T.sabe, hasta: T.curioso, render: (t0) => <Real t0={t0} /> },
      { nombre: "Familia", desde: T.curioso, hasta: T.bebes, render: (t0) => <Familia t0={t0} /> },
      { nombre: "Bebes", desde: T.bebes, hasta: T.animal2, render: (t0) => <Bebes t0={t0} /> },
      { nombre: "PerroBostezo", desde: T.animal2, hasta: T.eso, render: (t0) => <PerroBostezo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más con familia y amigos", T.familiares, T.empatia, C.yellow],
      ["Los perros también se contagian", T.perros, T.eso, C.yellow],
    ]}
    tics={[0.6, T.bostezas, T.empatia]}
  />
);
