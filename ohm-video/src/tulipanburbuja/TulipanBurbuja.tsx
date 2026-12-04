import narracion from "../../guion/tulipanburbuja/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Caida,
  Cierre,
  Compra,
  Gancho,
  Lujo,
  Virus,
  T,
} from "./Escenas";

export const DURACION_TULIPANBURBUJA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TulipanBurbuja: React.FC = () => (
  <Short
    carpeta="tulipanburbuja"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.n1637, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.n1637, hasta: T.simbolo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lujo", desde: T.simbolo, hasta: T.comprar, render: (t0) => <Lujo t0={t0} /> },
      { nombre: "Compra", desde: T.comprar, hasta: T.febrero, render: (t0) => <Compra t0={t0} /> },
      { nombre: "Caida", desde: T.febrero, hasta: T.yp, render: (t0) => <Caida t0={t0} /> },
      { nombre: "Virus", desde: T.yp, hasta: T.eso, render: (t0) => <Virus t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un bulbo, una casa", T.n1637, T.simbolo, C.red],
      ["símbolo de lujo", T.simbolo, T.comprar, C.purple],
      ["comprar para revender", T.comprar, T.febrero, C.yellow],
      ["la burbuja revienta", T.febrero, T.yp, C.orange],
      ["las rayas eran un virus", T.yp, T.eso, C.cyan],
    ]}
    tics={[0.6, T.casa, T.rayas, T.revenderlos, T.desplomaron, T.virus]}
  />
);
