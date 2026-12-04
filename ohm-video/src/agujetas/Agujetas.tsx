import narracion from "../../guion/agujetas/narracion.json";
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
  Fibras,
  Frenar,
  Gancho,
  Mito,
  T,
} from "./Escenas";

export const DURACION_AGUJETAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Agujetas: React.FC = () => (
  <Short
    carpeta="agujetas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.haces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.haces, hasta: T.cristales, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.cristales, hasta: T.microrroturas, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Fibras", desde: T.microrroturas, hasta: T.yp, render: (t0) => <Fibras t0={t0} /> },
      { nombre: "Frenar", desde: T.yp, hasta: T.eso, render: (t0) => <Frenar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un día después", T.haces, T.cristales, C.orange],
      ["el mito del ácido", T.cristales, T.microrroturas, C.red],
      ["microrroturas", T.microrroturas, T.yp, C.yellow],
      ["frenar duele más", T.yp, T.eso, C.cyan],
    ]}
    tics={[0.6, T.falso, T.microrroturas, T.fuerte, T.frenar]}
  />
);
