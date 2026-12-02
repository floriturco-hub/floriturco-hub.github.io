import narracion from "../../guion/qwerty/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Barras,
  Bucle,
  Cierre,
  Dvorak,
  Gancho,
  Maquina,
  Parejas,
  T,
} from "./Escenas";

export const DURACION_TECLADO_QWERTY_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TecladoQwerty: React.FC = () => (
  <Short
    carpeta="qwerty"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.letras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.letras, hasta: T.maquinas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Maquina", desde: T.maquinas, hasta: T.barra, render: (t0) => <Maquina t0={t0} /> },
      { nombre: "Barras", desde: T.barra, hasta: T.parejas, render: (t0) => <Barras t0={t0} /> },
      { nombre: "Parejas", desde: T.parejas, hasta: T.rapido2, render: (t0) => <Parejas t0={t0} /> },
      { nombre: "Dvorak", desde: T.rapido2, hasta: T.eso, render: (t0) => <Dvorak t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Las barras se trababan", T.trababan, T.parejas, C.red],
      ["Dvorak: letras usadas al centro", T.centro, T.eso, C.cyan],
    ]}
    tics={[0.6, T.chocaban, T.centro]}
  />
);
