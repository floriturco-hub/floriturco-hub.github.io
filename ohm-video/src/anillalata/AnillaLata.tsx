import narracion from "../../guion/anillalata/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Antes,
  Bucle,
  Cierre,
  Gancho,
  Palanca,
  Pitillo,
  T,
} from "./Escenas";

export const DURACION_ANILLALATA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AnillaLata: React.FC = () => (
  <Short
    carpeta="anillalata"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.anilla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.anilla, hasta: T.pitillo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pitillo", desde: T.pitillo, hasta: T.palanca, render: (t0) => <Pitillo t0={t0} /> },
      { nombre: "Palanca", desde: T.palanca, hasta: T.yp, render: (t0) => <Palanca t0={t0} /> },
      { nombre: "Antes", desde: T.yp, hasta: T.eso, render: (t0) => <Antes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Una palanca", T.palanca, T.hueco, C.yellow],
      ["Antes: se arrancaban", T.arrancaban, T.eso, C.red],
    ]}
    tics={[0.6, T.rompe, T.setenta]}
  />
);
