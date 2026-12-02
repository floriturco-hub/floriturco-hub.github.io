import narracion from "../../guion/bulbo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Ahorro,
  Bucle,
  Bulbo,
  Cancela,
  Cierre,
  Gancho,
  OlaProa,
  T,
} from "./Escenas";

export const DURACION_BULBO_BARCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BulboBarco: React.FC = () => (
  <Short
    carpeta="bulbo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.barcos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.barcos, hasta: T.avanza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "OlaProa", desde: T.avanza, hasta: T.bulbo, render: (t0) => <OlaProa t0={t0} /> },
      { nombre: "Bulbo", desde: T.bulbo, hasta: T.desfasada, render: (t0) => <Bulbo t0={t0} /> },
      { nombre: "Cancela", desde: T.desfasada, hasta: T.velocidad, render: (t0) => <Cancela t0={t0} /> },
      { nombre: "Ahorro", desde: T.velocidad, hasta: T.eso, render: (t0) => <Ahorro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Olas desfasadas: se cancelan", T.cancelan, T.velocidad, C.cyan],
      ["Hasta 15 % de ahorro", T.quince, T.eso, C.yellow],
    ]}
    tics={[0.6, T.bulbo, T.cancelan]}
  />
);
