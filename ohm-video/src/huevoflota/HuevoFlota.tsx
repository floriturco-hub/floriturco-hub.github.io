import narracion from "../../guion/huevoflota/narracion.json";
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
  DePie,
  Flota,
  Gancho,
  Poros,
  T,
} from "./Escenas";

export const DURACION_HUEVOFLOTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuevoFlota: React.FC = () => (
  <Short
    carpeta="huevoflota"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.metes, hasta: T.cascara, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Poros", desde: T.cascara, hasta: T.fresco, render: (t0) => <Poros t0={t0} /> },
      { nombre: "Flota", desde: T.fresco, hasta: T.yp, render: (t0) => <Flota t0={t0} /> },
      { nombre: "DePie", desde: T.yp, hasta: T.eso, render: (t0) => <DePie t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La cámara de aire crece", T.poros, T.fresco, C.cyan],
      ["Viejo: flota", T.viejo, T.yp, C.orange],
    ]}
    tics={[0.6, T.poros, T.salvavidas]}
  />
);
