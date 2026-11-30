"use client";

import { CustomerAccount } from "@/registry/fenix-ui/blocks/customer-account";
import { OrderTracking } from "@/registry/fenix-ui/blocks/order-tracking";

export default function StoreAccount() {
  return (
    <>
      <div className="mx-auto w-full max-w-content px-[var(--fenix-gutter)] pt-8">
        <OrderTracking />
      </div>
      <CustomerAccount />
    </>
  );
}
