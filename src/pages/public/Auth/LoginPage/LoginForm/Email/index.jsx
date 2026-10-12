// @ts-nocheck
import { Box } from "@mui/material";

import EmailX from "./EmailX";

export default function Email({ border, email, fg, handleSubmit, inputSx, loading, main, navigate, password, setEmail, setPassword, setShowPassword, showPassword }) {
  return (
    <Box component="form" onSubmit={handleSubmit}>
      <EmailX border={border} email={email} fg={fg} inputSx={inputSx} loading={loading} main={main} navigate={navigate} password={password} setEmail={setEmail} setPassword={setPassword} setShowPassword={setShowPassword} showPassword={showPassword} />
    </Box>
  );
}
