import AppLoader from "@/Utils/AppLoader";

/**
 * Overlay loader for blocking actions (saving, signing out…). Same look as the app loader:
 * real logo over a translucent, blurred backdrop.
 * @param {{ open?: boolean, message?: string }} props
 */
export default function ScreenLoader({ open = false, message }) {
  return <AppLoader show={open} tagline={message} />;
}
