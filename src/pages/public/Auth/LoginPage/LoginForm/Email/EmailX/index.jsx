// @ts-nocheck
import { Stack } from "@mui/material";

import SignIn from "./SignIn";
import RememberMe from "./RememberMe";
import Password from "./Password";
import Email from "./Email";

export default function EmailX({ border, email, fg, inputSx, loading, main, navigate, password, setEmail, setPassword, setShowPassword, showPassword }) {
  return (
    <Stack gap={2}>
      <Email email={email} fg={fg} inputSx={inputSx} setEmail={setEmail} />
    
      <Password fg={fg} inputSx={inputSx} password={password} setPassword={setPassword} setShowPassword={setShowPassword} showPassword={showPassword} />
    
      <RememberMe border={border} fg={fg} main={main} navigate={navigate} />
    
      <SignIn loading={loading} main={main} />
    </Stack>
  );
}
