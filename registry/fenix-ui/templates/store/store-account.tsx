"use client";

import { useRouter } from "next/navigation";
import { CustomerAccount } from "@/registry/fenix-ui/blocks/customer-account";
import { OrderTracking } from "@/registry/fenix-ui/blocks/order-tracking";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StoreAccount() {
  const router = useRouter();
  const to = useTemplateHref();
  return (
    <>
      <div className="mx-auto w-full max-w-content px-[var(--fenix-gutter)] pt-8">
        <OrderTracking />
      </div>
      <CustomerAccount onStartReturn={() => router.push(to("/returns"))} />
    </>
  );
}
