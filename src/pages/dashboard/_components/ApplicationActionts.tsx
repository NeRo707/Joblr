import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import useUpdateApplicationStatusMutation from "@/hooks/mutation/useUpdateApplicationStatusMutation";
import { Button } from "@/components/ui/button";
import type { Application } from "@/lib/schemas";
import { CheckCircle2, XCircle } from "lucide-react";

export function ApplicantActions({ app }: { app: Application }) {
  const { mutate, isPending } = useUpdateApplicationStatusMutation(app.id);

  return (
    <div className="flex gap-2 justify-end">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="text-destructive border-destructive/40 hover:bg-destructive/10"
            disabled={isPending}
          >
            <XCircle className="h-4 w-4 mr-1.5" />
            Reject
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject applicant?</AlertDialogTitle>
            <AlertDialogDescription>
              This will mark {app.user?.name ?? "this applicant"}'s application
              as rejected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => mutate({ status: "REJECTED" })}
            >
              Reject
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Button
        size="sm"
        disabled={isPending}
        onClick={() => mutate({ status: "ACCEPTED" })}
      >
        <CheckCircle2 className="h-4 w-4 mr-1.5" />
        Accept
      </Button>
    </div>
  );
}
