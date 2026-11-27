"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Package, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { euro } from "@/registry/fenix-ui/blocks/app-demo-data";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/registry/fenix-ui/ui/alert-dialog";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";
import { Input } from "@/registry/fenix-ui/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/fenix-ui/ui/table";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type ProductStatus = "attivo" | "bozza" | "archiviato";

type Product = { id: string; name: string; sku: string; category: string; price: number; stock: number; status: ProductStatus; description: string };

type Draft = { name: string; sku: string; category: string; price: string; stock: string; status: ProductStatus; description: string };

const categories = [
  { value: "Abbigliamento", label: "Abbigliamento" },
  { value: "Accessori", label: "Accessori" },
  { value: "Casa", label: "Casa" },
  { value: "Elettronica", label: "Elettronica" },
];

const statusBadge: Record<ProductStatus, { label: string; variant: "success" | "secondary" | "outline" }> = {
  attivo: { label: "Attivo", variant: "success" },
  bozza: { label: "Bozza", variant: "secondary" },
  archiviato: { label: "Archiviato", variant: "outline" },
};

const seed: ReadonlyArray<Product> = [
  { id: "p1", name: "T-shirt in cotone biologico", sku: "TSH-001", category: "Abbigliamento", price: 29, stock: 148, status: "attivo", description: "" },
  { id: "p2", name: "Felpa con cappuccio", sku: "FLP-014", category: "Abbigliamento", price: 69, stock: 42, status: "attivo", description: "" },
  { id: "p3", name: "Borsa in tela", sku: "BRS-003", category: "Accessori", price: 24, stock: 6, status: "attivo", description: "" },
  { id: "p4", name: "Tazza in ceramica", sku: "TZZ-021", category: "Casa", price: 16, stock: 0, status: "bozza", description: "" },
  { id: "p5", name: "Caricatore wireless", sku: "CRW-007", category: "Elettronica", price: 39, stock: 87, status: "attivo", description: "" },
  { id: "p6", name: "Cappello in lana", sku: "CPL-009", category: "Accessori", price: 34, stock: 0, status: "archiviato", description: "" },
];

const emptyDraft: Draft = { name: "", sku: "", category: "Abbigliamento", price: "", stock: "0", status: "bozza", description: "" };

function validate(draft: Draft, products: ReadonlyArray<Product>, editingId: string | null): Partial<Record<keyof Draft, string>> {
  const errors: Partial<Record<keyof Draft, string>> = {};
  if (draft.name.trim().length < 3) errors.name = "Scrivi almeno 3 caratteri.";
  if (!/^[A-Z]{3}-\d{3}$/.test(draft.sku.trim())) errors.sku = "Usa il formato ABC-123.";
  else if (products.some((product) => product.sku === draft.sku.trim() && product.id !== editingId)) errors.sku = "Questo codice esiste già.";
  const price = Number(draft.price.replace(",", "."));
  if (!draft.price.trim() || Number.isNaN(price) || price <= 0) errors.price = "Inserisci un prezzo maggiore di zero.";
  if (!/^\d+$/.test(draft.stock.trim())) errors.stock = "Inserisci un numero intero.";
  return errors;
}

type CrudAdminProps = {
  title?: string;
  description?: string;
  initialProducts?: ReadonlyArray<Product>;
  className?: string;
};

function CrudAdmin({ title = "Prodotti", description = "Crea, modifica e archivia i prodotti del catalogo.", initialProducts = seed, className }: CrudAdminProps) {
  const id = useId();
  const [products, setProducts] = useState(() => [...initialProducts]);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [submitted, setSubmitted] = useState(false);
  const [toDelete, setToDelete] = useState<Product | null>(null);
  const errors = validate(draft, products, editingId);
  const visible = useMemo(() => products.filter((product) => `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase())), [products, query]);

  const startCreate = () => {
    setEditingId(null);
    setDraft(emptyDraft);
    setSubmitted(false);
    setOpen(true);
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setDraft({ name: product.name, sku: product.sku, category: product.category, price: String(product.price).replace(".", ","), stock: String(product.stock), status: product.status, description: product.description });
    setSubmitted(false);
    setOpen(true);
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    const next: Product = {
      id: editingId ?? `p${Date.now()}`,
      name: draft.name.trim(),
      sku: draft.sku.trim(),
      category: draft.category,
      price: Number(draft.price.replace(",", ".")),
      stock: Number(draft.stock),
      status: draft.status,
      description: draft.description.trim(),
    };
    setProducts((current) => (editingId ? current.map((product) => (product.id === editingId ? next : product)) : [next, ...current]));
    toast.success(editingId ? `${next.name} aggiornato` : `${next.name} creato`);
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!toDelete) return;
    const removed = toDelete;
    setProducts((current) => current.filter((product) => product.id !== removed.id));
    setToDelete(null);
    toast(`${removed.name} eliminato`, {
      action: { label: "Annulla", onClick: () => setProducts((current) => [removed, ...current]) },
    });
  };

  const field = (key: keyof Draft) => ({
    id: `${id}-${key}`,
    "aria-invalid": submitted && errors[key] ? true : undefined,
    "aria-describedby": submitted && errors[key] ? `${id}-${key}-error` : undefined,
  });

  const error = (key: keyof Draft) =>
    submitted && errors[key] ? (
      <p id={`${id}-${key}-error`} className="text-footnote text-danger-text">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div data-slot="crud-admin" className={cn("flex flex-col", className)}>
      <AppPageHeader
        title={title}
        description={description}
        actions={
          <Button onClick={startCreate}>
            <Plus />
            Nuovo prodotto
          </Button>
        }
      />
      <div className="flex flex-col gap-4 p-4 md:p-6">
        <div className="relative max-w-sm">
          <label htmlFor={`${id}-search`} className="sr-only">
            Cerca prodotti
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input id={`${id}-search`} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cerca per nome, codice o categoria…" className="pl-9" />
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prodotto</TableHead>
                <TableHead className="max-md:hidden">Categoria</TableHead>
                <TableHead className="text-right">Prezzo</TableHead>
                <TableHead className="text-right max-sm:hidden">Scorte</TableHead>
                <TableHead>Stato</TableHead>
                <TableHead>
                  <span className="sr-only">Azioni</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence initial={false}>
                {visible.map((product) => (
                  <motion.tr key={product.id} layout initial={{ opacity: 0, backgroundColor: "var(--fenix-blue-3)" }} animate={{ opacity: 1, backgroundColor: "rgba(0,0,0,0)" }} exit={{ opacity: 0 }} transition={{ ...spring.smooth, backgroundColor: { duration: 1.2 } }} className="border-b border-border last:border-b-0">
                    <TableCell>
                      <span className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                          <Package className="size-4" aria-hidden="true" />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="truncate font-medium">{product.name}</span>
                          <span className="font-mono text-caption text-muted-foreground">{product.sku}</span>
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground max-md:hidden">{product.category}</TableCell>
                    <TableCell className="text-right tabular-nums">{euro(product.price, 2)}</TableCell>
                    <TableCell className={cn("text-right tabular-nums max-sm:hidden", product.stock === 0 ? "text-danger-text" : product.stock < 10 && "text-warning-text")}>{product.stock}</TableCell>
                    <TableCell>
                      <Badge variant={statusBadge[product.status].variant} size="sm">
                        {statusBadge[product.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon-sm" aria-label={`Modifica ${product.name}`} onClick={() => startEdit(product)}>
                          <Pencil />
                        </Button>
                        <Button variant="ghost" size="icon-sm" aria-label={`Elimina ${product.name}`} onClick={() => setToDelete(product)} className="hover:text-danger-text">
                          <Trash2 />
                        </Button>
                      </span>
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {visible.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    Nessun prodotto trovato.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
        <DrawerContent className="sm:[--drawer-content-width:28rem]">
          <form onSubmit={save} noValidate className="flex h-full flex-col">
            <DrawerHeader>
              <DrawerTitle>{editingId ? "Modifica prodotto" : "Nuovo prodotto"}</DrawerTitle>
              <DrawerDescription>I campi con l&apos;asterisco sono obbligatori.</DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
                  Nome *
                </label>
                <Input {...field("name")} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
                {error("name")}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-sku`} className="text-body-sm font-medium">
                    Codice *
                  </label>
                  <Input {...field("sku")} value={draft.sku} onChange={(event) => setDraft({ ...draft, sku: event.target.value.toUpperCase() })} placeholder="ABC-123" className="font-mono" />
                  {error("sku")}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span id={`${id}-category-label`} className="text-body-sm font-medium">
                    Categoria
                  </span>
                  <Select items={categories} value={draft.category} onValueChange={(value) => setDraft({ ...draft, category: String(value) })}>
                    <SelectTrigger aria-labelledby={`${id}-category-label`} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-price`} className="text-body-sm font-medium">
                    Prezzo in euro *
                  </label>
                  <Input {...field("price")} inputMode="decimal" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="29,00" />
                  {error("price")}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-stock`} className="text-body-sm font-medium">
                    Scorte
                  </label>
                  <Input {...field("stock")} inputMode="numeric" value={draft.stock} onChange={(event) => setDraft({ ...draft, stock: event.target.value })} />
                  {error("stock")}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span id={`${id}-status-label`} className="text-body-sm font-medium">
                  Stato
                </span>
                <SegmentedControl value={draft.status} onValueChange={(status) => setDraft({ ...draft, status })} aria-labelledby={`${id}-status-label`} className="w-full">
                  <SegmentedControlItem value="bozza">Bozza</SegmentedControlItem>
                  <SegmentedControlItem value="attivo">Attivo</SegmentedControlItem>
                  <SegmentedControlItem value="archiviato">Archiviato</SegmentedControlItem>
                </SegmentedControl>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${id}-description`} className="text-body-sm font-medium">
                  Descrizione
                </label>
                <Textarea id={`${id}-description`} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className="min-h-24" />
              </div>
            </div>
            <DrawerFooter className="flex-row justify-end border-t border-border">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Annulla
              </Button>
              <Button type="submit">{editingId ? "Salva le modifiche" : "Crea prodotto"}</Button>
            </DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
      <AlertDialog open={toDelete !== null} onOpenChange={(next) => !next && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminare {toDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>Il prodotto sparisce dal catalogo. Per qualche secondo puoi ancora annullare.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" />}>Annulla</AlertDialogClose>
            <Button variant="destructive" onClick={confirmDelete}>
              Elimina
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export { CrudAdmin };
