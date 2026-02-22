import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import type { Company } from "@/lib/schemas";
import useUpdateCompanyMutation from "@/hooks/mutation/useUpdateCompanyMutation";

interface Props {
  company: Company;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type CompanyFormValues = Pick<
  Company,
  "name" | "location" | "website" | "description" | "logoUrl"
>;

export default function EditCompanySheet({
  company,
  open,
  onOpenChange,
}: Props) {
  const { mutate, isPending } = useUpdateCompanyMutation(company.id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormValues>({
    defaultValues: {
      name: company.name ?? "",
      location: company.location ?? "",
      website: company.website ?? "",
      description: company.description ?? "",
      logoUrl: company.logoUrl ?? "",
    },
  });

  const onSubmit = (values: CompanyFormValues) => {
    mutate(values, {
      onSuccess: () => onOpenChange(false),
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Edit Company</SheetTitle>
          <SheetDescription>
            Update your company profile. Changes are visible to applicants.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 py-6">
          <div className="space-y-1.5">
            <Label htmlFor="name">Company name</Label>
            <Input
              id="name"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location">Location</Label>
            <Input id="location" {...register("location")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              type="url"
              placeholder="https://..."
              {...register("website")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="logoUrl">Logo URL</Label>
            <Input
              id="logoUrl"
              type="url"
              placeholder="https://..."
              {...register("logoUrl")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" rows={4} {...register("description")} />
          </div>

          <SheetFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving..." : "Save changes"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
