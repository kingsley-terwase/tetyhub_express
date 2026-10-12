// @ts-nocheck
import KeyHighlights from "../KeyHighlights";

export default function KeyHighlightsBlock({ PRODUCT, bg, border, fg, main }) {
  return (
    <KeyHighlights
      product={PRODUCT}
      fg={fg}
      border={border}
      main={main}
      bg={bg}
    />
  );
}
