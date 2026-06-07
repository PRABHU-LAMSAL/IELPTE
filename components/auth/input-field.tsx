import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface InputFieldProps extends React.ComponentProps<"input"> {
  label: string;
  id: string;
  error?: string;
  labelAction?: React.ReactNode;
}

export function InputField({
  label,
  id,
  error,
  labelAction,
  className,
  ...props
}: InputFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {labelAction}
      </div>
      <Input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "h-11 rounded-xl border-border/80 bg-white/80 shadow-sm transition-shadow focus-visible:shadow-md",
          error && "border-danger focus-visible:ring-danger",
          className
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
