import narracion from "../../guion/pielgallina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Animales,
  Bucle,
  Cierre,
  Gancho,
  Harvard,
  Musculo,
  Reflejo,
  T,
} from "./Escenas";

export const DURACION_PIEL_GALLINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PielGallina: React.FC = () => (
  <Short
    carpeta="pielgallina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.frio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.frio, hasta: T.cada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Musculo", desde: T.cada, hasta: T.peludos, render: (t0) => <Musculo t0={t0} /> },
      { nombre: "Animales", desde: T.peludos, hasta: T.perdimos, render: (t0) => <Animales t0={t0} /> },
      { nombre: "Reflejo", desde: T.perdimos, hasta: T.pelo2, render: (t0) => <Reflejo t0={t0} /> },
      { nombre: "Harvard", desde: T.pelo2, hasta: T.eso, render: (t0) => <Harvard t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pelo erizado: abriga o asusta", T.abriga, T.perdimos, C.yellow],
      ["También activa el crecimiento del pelo", T.celulas, T.eso, C.cyan],
    ]}
    tics={[0.6, T.contrae, T.celulas]}
  />
);
