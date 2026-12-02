import narracion from "../../guion/reactor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cherenkov,
  Cierre,
  Escudo,
  Fondo,
  Gancho,
  Superficie,
  T,
} from "./Escenas";

export const DURACION_REACTOR_NADAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ReactorNadar: React.FC = () => (
  <Short
    carpeta="reactor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.centrales, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.centrales, hasta: T.agua, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Escudo", desde: T.agua, hasta: T.nadaras, render: (t0) => <Escudo t0={t0} /> },
      { nombre: "Superficie", desde: T.nadaras, hasta: T.peligro, render: (t0) => <Superficie t0={t0} /> },
      { nombre: "Fondo", desde: T.peligro, hasta: T.azul2, render: (t0) => <Fondo t0={t0} /> },
      { nombre: "Cherenkov", desde: T.azul2, hasta: T.si, render: (t0) => <Cherenkov t0={t0} /> },
      { nombre: "Cierre", desde: T.si, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El agua frena la radiación", T.frena, T.nadaras, C.cyan],
      ["Menos radiación que en la calle", T.calle, T.peligro, C.yellow],
    ]}
    tics={[0.6, T.mortal, T.brillo]}
  />
);
