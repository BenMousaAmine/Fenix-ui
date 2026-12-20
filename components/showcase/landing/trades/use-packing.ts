"use client";

import { useState } from "react";
import { siteToast } from "@/components/showcase/site-toast";
import { orders, type Order } from "@/components/showcase/landing/trades/roastery-data";

function bagKey(order: Order, bagId: string): string {
  return `${order.id}-${bagId}`;
}

function usePacking() {
  const [packed, setPacked] = useState<ReadonlyArray<string>>([]);
  const [ticked, setTicked] = useState<ReadonlyArray<string>>(["1084-a"]);
  const [openId, setOpenId] = useState("1084");
  const queue = orders.filter((order) => !packed.includes(order.id));
  const open = queue.find((order) => order.id === openId) ?? queue[0] ?? null;

  function isTicked(order: Order, bagId: string): boolean {
    return ticked.includes(bagKey(order, bagId));
  }

  function tick(order: Order, bagId: string, value: boolean) {
    const key = bagKey(order, bagId);
    setTicked((current) => (value ? [...current, key] : current.filter((item) => item !== key)));
  }

  function undoPack(order: Order) {
    setPacked((current) => current.filter((id) => id !== order.id));
    setOpenId(order.id);
  }

  function pack(order: Order) {
    setPacked((current) => [...current, order.id]);
    siteToast.success(`Box for ${order.customer} packed`, { action: { label: "Undo", onClick: () => undoPack(order) } });
  }

  return { queue, open, openOrder: setOpenId, isTicked, tick, pack };
}

export { usePacking };
