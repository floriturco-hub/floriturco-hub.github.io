import narracion from "../../guion/pinguinopiedra/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unregalo,
  E1Nidosdepie,
  E2Unapromesa,
  E3Ladrones,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PINGUINOPIEDRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PinguinoPiedra: React.FC = () => (
  <Short
    carpeta="pinguinopiedra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lisa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unregalo", desde: T.lisa, hasta: T.adelia, render: (t0) => <E0Unregalo t0={t0} /> },
      { nombre: "E1Nidosdepie", desde: T.adelia, hasta: T.valiosa, render: (t0) => <E1Nidosdepie t0={t0} /> },
      { nombre: "E2Unapromesa", desde: T.valiosa, hasta: T.yp, render: (t0) => <E2Unapromesa t0={t0} /> },
      { nombre: "E3Ladrones", desde: T.yp, hasta: T.eso, render: (t0) => <E3Ladrones t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un regalo", T.lisa, T.adelia, C.purpleLight],
      ["nidos de piedra", T.adelia, T.valiosa, C.yellow],
      ["una promesa", T.valiosa, T.yp, C.cyan],
      ["ladrones", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hembra, T.congelarlos, T.acepta, T.vecinos]}
  />
);
