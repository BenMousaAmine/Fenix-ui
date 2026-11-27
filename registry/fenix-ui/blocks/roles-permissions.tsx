"use client";

import { Fragment, useId, useState, type FormEvent } from "react";
import { Lock, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { SettingsSaveBar } from "@/registry/fenix-ui/blocks/settings-layout";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Role = { id: string; name: string; members: number; locked?: boolean };

type PermissionGroup = { group: string; items: ReadonlyArray<{ id: string; label: string; description: string }> };

const defaultRoles: ReadonlyArray<Role> = [
  { id: "owner", name: "Proprietario", members: 1, locked: true },
  { id: "admin", name: "Admin", members: 2 },
  { id: "member", name: "Membro", members: 9 },
  { id: "guest", name: "Ospite", members: 3 },
];

const groups: ReadonlyArray<PermissionGroup> = [
  {
    group: "Clienti",
    items: [
      { id: "customers.read", label: "Vedere i clienti", description: "Elenco, schede e storico" },
      { id: "customers.write", label: "Creare e modificare", description: "Anche importare da CSV" },
      { id: "customers.delete", label: "Eliminare", description: "Anche in blocco" },
    ],
  },
  {
    group: "Fatturazione",
    items: [
      { id: "billing.read", label: "Vedere fatture e piano", description: "" },
      { id: "billing.write", label: "Cambiare piano e pagamenti", description: "" },
    ],
  },
  {
    group: "Workspace",
    items: [
      { id: "team.invite", label: "Invitare persone", description: "" },
      { id: "team.roles", label: "Gestire i ruoli", description: "Questa pagina" },
      { id: "api.keys", label: "Creare chiavi API", description: "" },
    ],
  },
];

const allPermissions = groups.flatMap((group) => group.items.map((item) => item.id));

const defaultMatrix: Record<string, ReadonlyArray<string>> = {
  owner: allPermissions,
  admin: allPermissions.filter((permission) => permission !== "billing.write"),
  member: ["customers.read", "customers.write", "billing.read", "team.invite"],
  guest: ["customers.read"],
};

type RolesPermissionsProps = {
  roles?: ReadonlyArray<Role>;
  className?: string;
};

function RolesPermissions({ roles: initialRoles = defaultRoles, className }: RolesPermissionsProps) {
  const id = useId();
  const [roles, setRoles] = useState(() => [...initialRoles]);
  const [saved, setSaved] = useState(defaultMatrix);
  const [matrix, setMatrix] = useState(defaultMatrix);
  const [saving, setSaving] = useState(false);
  const [newRole, setNewRole] = useState("");
  const dirty = JSON.stringify(saved) !== JSON.stringify(matrix);

  const toggle = (roleId: string, permission: string, value: boolean) =>
    setMatrix((current) => {
      const list = new Set(current[roleId] ?? []);
      if (value) list.add(permission);
      else list.delete(permission);
      return { ...current, [roleId]: allPermissions.filter((item) => list.has(item)) };
    });

  const toggleGroup = (roleId: string, group: PermissionGroup, value: boolean) => group.items.forEach((item) => toggle(roleId, item.id, value));

  const addRole = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newRole.trim();
    if (name.length < 2 || roles.some((role) => role.name.toLowerCase() === name.toLowerCase())) return;
    const roleId = `role-${Date.now()}`;
    setRoles((current) => [...current, { id: roleId, name, members: 0 }]);
    setMatrix((current) => ({ ...current, [roleId]: ["customers.read"] }));
    setNewRole("");
  };

  const save = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSaved(matrix);
    setSaving(false);
    toast.success("Permessi aggiornati");
  };

  return (
    <div data-slot="roles-permissions" className={cn("flex flex-col", className)}>
      <AppPageHeader
        title="Ruoli e permessi"
        description="Decidi cosa può fare ogni ruolo. Le modifiche valgono per tutti i membri con quel ruolo."
        actions={
          <Popover>
            <PopoverTrigger render={<Button />}>
              <Plus />
              Nuovo ruolo
            </PopoverTrigger>
            <PopoverContent align="end" className="w-72">
              <form onSubmit={addRole} className="flex flex-col gap-3">
                <PopoverTitle className="text-body-sm font-medium">Nuovo ruolo</PopoverTitle>
                <label htmlFor={`${id}-role`} className="sr-only">
                  Nome del ruolo
                </label>
                <Input id={`${id}-role`} value={newRole} onChange={(event) => setNewRole(event.target.value)} placeholder="Contabile" autoFocus />
                <Button type="submit" size="sm" disabled={newRole.trim().length < 2}>
                  Aggiungi
                </Button>
              </form>
            </PopoverContent>
          </Popover>
        }
      />
      <div className="p-4 md:p-6">
        <div className="relative overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Permessi per ruolo</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 border-b border-border bg-card px-4 py-3 text-footnote font-medium text-muted-foreground">
                  Permesso
                </th>
                {roles.map((role) => (
                  <th key={role.id} scope="col" className="min-w-28 border-b border-border px-3 py-3 text-center">
                    <span className="flex flex-col items-center gap-0.5">
                      <span className="flex items-center gap-1 text-body-sm font-medium">
                        {role.locked && <Lock className="size-3 text-muted-foreground" aria-label="Non modificabile" />}
                        {role.name}
                      </span>
                      <span className="text-caption font-normal text-muted-foreground">{role.members} {role.members === 1 ? "persona" : "persone"}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <Fragment key={group.group}>
                  <tr>
                    <th scope="colgroup" className="sticky left-0 z-10 border-b border-border bg-muted px-4 py-2 text-caption font-semibold uppercase tracking-wider text-muted-foreground">
                      {group.group}
                    </th>
                    {roles.map((role) => {
                      const granted = group.items.filter((item) => matrix[role.id]?.includes(item.id)).length;
                      return (
                        <td key={role.id} className="border-b border-border bg-muted px-3 py-2 text-center">
                          <Checkbox
                            aria-label={`Tutti i permessi ${group.group} per ${role.name}`}
                            checked={granted === group.items.length}
                            indeterminate={granted > 0 && granted < group.items.length}
                            disabled={role.locked}
                            onCheckedChange={(checked) => toggleGroup(role.id, group, checked === true)}
                          />
                        </td>
                      );
                    })}
                  </tr>
                  {group.items.map((item) => (
                    <tr key={item.id} className="group/row">
                      <th scope="row" className="sticky left-0 z-10 border-b border-border bg-card px-4 py-3 font-normal transition-colors group-hover/row:bg-accent/40">
                        <span className="block text-body-sm">{item.label}</span>
                        {item.description && <span className="block text-caption text-muted-foreground">{item.description}</span>}
                      </th>
                      {roles.map((role) => (
                        <td key={role.id} className="border-b border-border px-3 py-3 text-center transition-colors group-hover/row:bg-accent/40">
                          <Checkbox aria-label={`${item.label} per ${role.name}`} checked={matrix[role.id]?.includes(item.id) ?? false} disabled={role.locked} onCheckedChange={(checked) => toggle(role.id, item.id, checked === true)} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <SettingsSaveBar dirty={dirty} saving={saving} onReset={() => setMatrix(saved)} onSave={save} />
      </div>
    </div>
  );
}

export { RolesPermissions };
