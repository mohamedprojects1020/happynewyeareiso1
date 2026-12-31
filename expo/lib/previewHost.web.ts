import { isPreviewHost } from "./previewHostRule";

/** True only when the app is open inside Lovable's own preview, never on the published address. */
export const isLovablePreview: boolean = typeof window !== "undefined" && isPreviewHost(window.location.hostname);
