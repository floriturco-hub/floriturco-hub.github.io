import narracion from "../../guion/salidaverde/narracion.json";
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
  Letras,
  Ojos,
  Ota,
  Verde,
  T,
} from "./Escenas";

export const DURACION_SALIDA_VERDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SalidaVerde: React.FC = () => (
  <Short
    carpeta="salidaverde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mundo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mundo, hasta: T.letras, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Letras", desde: T.letras, hasta: T.casualidad, render: (t0) => <Letras t0={t0} /> },
      { nombre: "Verde", desde: T.casualidad, hasta: T.luz, render: (t0) => <Verde t0={t0} /> },
      { nombre: "Ojos", desde: T.luz, hasta: T.diseno2, render: (t0) => <Ojos t0={t0} /> },
      { nombre: "Ota", desde: T.diseno2, hasta: T.eso, render: (t0) => <Ota t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ves mejor el verde con poca luz", T.sensibles, T.diseno2, C.cyan],
      ["Diseño de Yukio Ota", T.incendios, T.eso, C.yellow],
    ]}
    tics={[0.6, T.semaforo, T.brillan]}
  />
);
