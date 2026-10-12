// @ts-nocheck

import AppLoader from "@/Utils/AppLoader";

import { useLoginForm } from "./useLoginForm";
import Email from "./Email";

export default function LoginForm() {
  const { border, email, fg, handleSubmit, inputSx, loading, main, navigate, password, setEmail, setPassword, setShowPassword, showPassword } = useLoginForm();

  return (
    <>
      <AppLoader show={loading} tagline="Signing you in..." />

      <Email border={border} email={email} fg={fg} handleSubmit={handleSubmit} inputSx={inputSx} loading={loading} main={main} navigate={navigate} password={password} setEmail={setEmail} setPassword={setPassword} setShowPassword={setShowPassword} showPassword={showPassword} />
    </>
  );
}