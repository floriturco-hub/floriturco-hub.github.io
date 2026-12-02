import narracion from "../../guion/puertaolvido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Archiva,
  Bucle,
  Cierre,
  Cocina,
  Comparacion,
  Escena,
  Estudio,
  Gancho,
  Truco,
  T,
} from "./Escenas";

export const DURACION_PUERTA_OLVIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PuertaOlvido: React.FC = () => (
  <Short
    carpeta="puertaolvido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Cocina", desde: T.vas, hasta: T.al, render: (t0) => <Cocina t0={t0} /> },
      { nombre: "Bucle", desde: T.al, hasta: T.en, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Estudio", desde: T.en, hasta: T.los, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Comparacion", desde: T.los, hasta: T.la, render: (t0) => <Comparacion t0={t0} /> },
      { nombre: "Escena", desde: T.la, hasta: T.al2, render: (t0) => <Escena t0={t0} /> },
      { nombre: "Archiva", desde: T.al2, hasta: T.truco2, render: (t0) => <Archiva t0={t0} /> },
      { nombre: "Truco", desde: T.truco2, hasta: T.asi, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Efecto puerta", T.cruzaban, T.la, C.yellow],
      ["Memoria por escenas", T.escenas, T.truco2, C.cyan],
    ]}
    tics={[0.6, T.en, T.marca]}
  />
);
