import type { VisualSpec } from "@/data/visuals";
import FractionModel from "./visuals/FractionModel";
import PlaceValueChart from "./visuals/PlaceValueChart";
import TenFrame from "./visuals/TenFrame";
import NumberLineJumps from "./visuals/NumberLineJumps";
import ArrayGrid from "./visuals/ArrayGrid";
import CoordinateGraph from "./visuals/CoordinateGraph";
import CircleDiagram from "./visuals/CircleDiagram";
import LabelledTriangle from "./visuals/LabelledTriangle";
import RatioTable from "./visuals/RatioTable";
import DoubleNumberLine from "./visuals/DoubleNumberLine";
import PolygonSet from "./visuals/PolygonSet";
import BalanceScale from "./visuals/BalanceScale";
import MoneySet from "./visuals/MoneySet";
import ClockFace from "./visuals/ClockFace";
import AngleFigure from "./visuals/AngleFigure";
import DotPlot from "./visuals/DotPlot";
import Pictograph from "./visuals/Pictograph";
import BoxPlot from "./visuals/BoxPlot";
import VennDiagram from "./visuals/VennDiagram";

/**
 * The one dispatcher for the visual component family (panel spec §1.4).
 * Each subcomponent renders its visual AND its caption — callers never
 * render a caption separately.
 */
export default function VisualModel({ spec }: { spec: VisualSpec }) {
  switch (spec.kind) {
    case "fraction":
      return <FractionModel spec={spec} />;
    case "placeValue":
      return <PlaceValueChart spec={spec} />;
    case "tenFrame":
      return <TenFrame spec={spec} />;
    case "numberLine":
      return <NumberLineJumps spec={spec} />;
    case "array":
      return <ArrayGrid spec={spec} />;
    case "graph":
      return <CoordinateGraph spec={spec} />;
    case "circle":
      return <CircleDiagram spec={spec} />;
    case "triangle":
      return <LabelledTriangle spec={spec} />;
    case "ratioTable":
      return <RatioTable spec={spec} />;
    case "doubleLine":
      return <DoubleNumberLine spec={spec} />;
    case "polygons":
      return <PolygonSet spec={spec} />;
    case "balance":
      return <BalanceScale spec={spec} />;
    case "moneySet":
      return <MoneySet spec={spec} />;
    case "clock":
      return <ClockFace spec={spec} />;
    case "angle":
      return <AngleFigure spec={spec} />;
    case "dotPlot":
      return <DotPlot spec={spec} />;
    case "pictograph":
      return <Pictograph spec={spec} />;
    case "boxPlot":
      return <BoxPlot spec={spec} />;
    case "venn":
      return <VennDiagram spec={spec} />;
  }
}
