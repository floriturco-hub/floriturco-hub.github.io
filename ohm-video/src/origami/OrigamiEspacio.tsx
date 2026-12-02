import narracion from "../../guion/origami/narracion.json";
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
  Origami,
  PliegueMiura,
  Tiron,
  T,
} from "./Escenas";

export const DURACION_ORIGAMI_ESPACIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OrigamiEspacio: React.FC = () => (
  <Short
    carpeta="origami"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.satelite, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.satelite, hasta: T.origami, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Origami", desde: T.origami, hasta: T.miura, render: (t0) => <Origami t0={t0} /> },
      { nombre: "PliegueMiura", desde: T.miura, hasta: T.doblez2, render: (t0) => <PliegueMiura t0={t0} /> },
      { nombre: "Tiron", desde: T.doblez2, hasta: T.asi, render: (t0) => <Tiron t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Viajan plegados como origami", T.espacio, T.miura, C.cyan],
      ["Se abre de un solo tirón", T.tiron2, T.asi, C.yellow],
    ]}
    tics={[0.6, T.paquete, T.tiron2]}
  />
);
