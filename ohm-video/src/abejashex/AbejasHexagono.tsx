import narracion from "../../guion/abejashex/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Area,
  Bucle,
  Cera,
  Cierre,
  Circulos,
  Demostracion,
  Gancho,
  Teselas,
  T,
} from "./Escenas";

export const DURACION_ABEJAS_HEXAGONO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AbejasHexagono: React.FC = () => (
  <Short
    carpeta="abejashex"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.panal, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.panal, hasta: T.cera, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cera", desde: T.cera, hasta: T.circulos2, render: (t0) => <Cera t0={t0} /> },
      { nombre: "Circulos", desde: T.circulos2, hasta: T.tres, render: (t0) => <Circulos t0={t0} /> },
      { nombre: "Teselas", desde: T.tres, hasta: T.espacio, render: (t0) => <Teselas t0={t0} /> },
      { nombre: "Area", desde: T.espacio, hasta: T.demostracion, render: (t0) => <Area t0={t0} /> },
      { nombre: "Demostracion", desde: T.demostracion, hasta: T.eso, render: (t0) => <Demostracion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más miel con menos cera", T.pared, T.demostracion, C.yellow],
      ["Demostrado en 1999", T.y1999, T.eso, C.yellow],
    ]}
    tics={[0.6, T.huecos, T.pared]}
  />
);
