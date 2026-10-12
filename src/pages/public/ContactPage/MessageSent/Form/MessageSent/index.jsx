// @ts-nocheck

import Name from "./Name";
import MessageSentX from "./MessageSentX";

export default function MessageSent({ border, fg, form, handleSubmit, inputSx, main, setSubmitted, submitted, update }) {
  return (
    submitted ? (
      <MessageSentX fg={fg} main={main} setSubmitted={setSubmitted} />
    ) : (
      <Name border={border} fg={fg} form={form} handleSubmit={handleSubmit} inputSx={inputSx} main={main} update={update} />
    )
  );
}
