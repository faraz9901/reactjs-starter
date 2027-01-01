import { Trash2 } from "lucide-react";
import { useConfirm } from "react-async-confirm";
import { toast } from "sonner";
import { AsyncState } from "@/components/ui/async-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUsers } from "../hooks/use-users";
import type { UserListItem, UserStatus } from "../types/users.responses";

const statusVariant: Record<UserStatus, "default" | "secondary" | "destructive"> = {
  active: "default",
  invited: "secondary",
  suspended: "destructive",
};

function UsersSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-11 w-full" />
      ))}
    </div>
  );
}

export function UsersTable() {
  const { data, isLoading, isError, refetch } = useUsers();
  const confirm = useConfirm();

  async function handleDelete(user: UserListItem) {
    const result = await confirm({
      title: `Delete ${user.name}?`,
      description: "This action cannot be undone.",
      confirmText: "Delete",
      cancelText: "Cancel",
      styles: { confirmButton: { backgroundColor: "var(--destructive)" } },
    });

    if (result.confirmed) {
      // Demo only — there is no delete endpoint yet. In a real feature, run
      // the delete mutation here (plus query invalidation) instead of toasting.
      toast.success(`${user.name} would be deleted (demo)`);
    }
  }

  return (
    <AsyncState
      isLoading={isLoading}
      isError={isError}
      isEmpty={data?.length === 0}
      onRetry={() => refetch()}
      skeleton={<UsersSkeleton />}
      empty={
        <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          No users yet.
        </div>
      }
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.name}</TableCell>
              <TableCell className="text-muted-foreground">{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[user.status]} className="capitalize">
                  {user.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(user)}
                  aria-label={`Delete ${user.name}`}
                >
                  <Trash2 className="size-4" />
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-3 flex justify-end">
        <Button variant="ghost" size="sm" onClick={() => refetch()}>
          Refresh
        </Button>
      </div>
    </AsyncState>
  );
}
