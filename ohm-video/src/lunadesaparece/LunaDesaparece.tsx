import narracion from "../../guion/lunadesaparece/narracion.json";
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
  Costa,
  Dias,
  Eje,
  Gancho,
  Mareas,
  Noches,
  T,
} from "./Escenas";

export const DURACION_LUNA_DESAPARECE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LunaDesaparece: React.FC = () => (
  <Short
    carpeta="lunadesaparece"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imagina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imagina, hasta: T.primero, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mareas", desde: T.primero, hasta: T.animales, render: (t0) => <Mareas t0={t0} /> },
      { nombre: "Costa", desde: T.animales, hasta: T.largo, render: (t0) => <Costa t0={t0} /> },
      { nombre: "Eje", desde: T.largo, hasta: T.dias, render: (t0) => <Eje t0={t0} /> },
      { nombre: "Dias", desde: T.dias, hasta: T.noches2, render: (t0) => <Dias t0={t0} /> },
      { nombre: "Noches", desde: T.noches2, hasta: T.eso, render: (t0) => <Noches t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mareas solo del Sol: menos de la mitad", T.mitad, T.animales, C.cyan],
      ["Noches mucho más oscuras", T.oscuras, T.eso, C.yellow],
    ]}
    tics={[0.6, T.esfuma, T.oscuras]}
  />
);
