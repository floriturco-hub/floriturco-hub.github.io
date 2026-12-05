import narracion from "../../guion/morsacolmillos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unmetro,
  E1Piolets,
  E2Noparacome,
  E3Odobenus,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MORSACOLMILLOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MorsaColmillos: React.FC = () => (
  <Short
    carpeta="morsacolmillos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unmetro", desde: T.metro, hasta: T.crecer, render: (t0) => <E0Unmetro t0={t0} /> },
      { nombre: "E1Piolets", desde: T.crecer, hasta: T.dominan, render: (t0) => <E1Piolets t0={t0} /> },
      { nombre: "E2Noparacome", desde: T.dominan, hasta: T.yp, render: (t0) => <E2Noparacome t0={t0} /> },
      { nombre: "E3Odobenus", desde: T.yp, hasta: T.eso, render: (t0) => <E3Odobenus t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un metro", T.metro, T.crecer, C.purpleLight],
      ["piolets", T.crecer, T.dominan, C.yellow],
      ["no para comer", T.dominan, T.yp, C.cyan],
      ["Odobenus", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hembras, T.borde, T.aspiradora, T.dientes]}
  />
);
