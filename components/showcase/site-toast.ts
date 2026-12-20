import { toast } from "@/registry/fenix-ui/ui/toast";

const siteToasterId = "site";

type SiteToastOptions = Omit<NonNullable<Parameters<typeof toast.success>[1]>, "toasterId">;

const siteToast = {
  show: (message: string, options?: SiteToastOptions) => toast(message, { ...options, toasterId: siteToasterId }),
  success: (message: string, options?: SiteToastOptions) => toast.success(message, { ...options, toasterId: siteToasterId }),
  error: (message: string, options?: SiteToastOptions) => toast.error(message, { ...options, toasterId: siteToasterId }),
};

export { siteToast, siteToasterId };
