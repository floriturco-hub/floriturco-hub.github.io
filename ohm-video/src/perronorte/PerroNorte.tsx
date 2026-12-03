import narracion from "../../guion/perronorte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agita,
  Anotaron,
  Cierre,
  Estudio,
  Fijate,
  Gancho,
  Magnetico,
  Resultado,
  T,
} from "./Escenas";

export const DURACION_PERRONORTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroNorte: React.FC = () => (
  <Short
    carpeta="perronorte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fijate, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Fijate", desde: T.fijate, hasta: T.ano, render: (t0) => <Fijate t0={t0} /> },
      { nombre: "Estudio", desde: T.ano, hasta: T.anotaron, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Anotaron", desde: T.anotaron, hasta: T.resultado, render: (t0) => <Anotaron t0={t0} /> },
      { nombre: "Resultado", desde: T.resultado, hasta: T.cree, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Magnetico", desde: T.cree, hasta: T.yc, render: (t0) => <Magnetico t0={t0} /> },
      { nombre: "Agita", desde: T.yc, hasta: T.eso, render: (t0) => <Agita t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Se alinean de norte a sur", T.oeste, T.cree, C.yellow],
      ["Campo agitado: sin preferencia", T.desaparece, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.sur, T.desaparece]}
  />
);
