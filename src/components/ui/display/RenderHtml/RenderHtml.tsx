import { fonts } from "@/constants";
import BaseRenderHtml from "@native-html/render";
import { useWindowDimensions } from "react-native";
import { RenderHtmlProps } from "./RenderHtml.types";

const systemFonts = [...Object.values(fonts.en), ...Object.values(fonts.ar)];

const RenderHtml = ({ source, tagsStyles }: RenderHtmlProps) => {
  const { width } = useWindowDimensions();

  return (
    <BaseRenderHtml
      contentWidth={width}
      source={source}
      tagsStyles={tagsStyles}
      systemFonts={systemFonts}
    />
  );
};

export default RenderHtml;
