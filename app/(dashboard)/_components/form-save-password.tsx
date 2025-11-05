import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { passwordSchema, PasswordSchemaType } from "@/schema/password.schema";
import { SaveIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PasswordConfig } from "@/lib/password";
import PasswordOptionsTags from "./password-options-tags";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreatePasswordAction } from "../_actions/create-password.action";
import { toast } from "sonner";

interface Props {
  password: string;
  passwordConfig: PasswordConfig;
}

const FormSavePassword = ({ password, passwordConfig }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<PasswordSchemaType>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      title: "",
      password: "",
      length: 0,
      hasUppercase: false,
      hasLowercase: false,
      hasNumbers: false,
      hasSymbols: false,
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.setValue("password", password);
      form.setValue("length", passwordConfig.length as number);
      form.setValue("hasUppercase", passwordConfig.hasUppercase as boolean);
      form.setValue("hasLowercase", passwordConfig.hasLowercase as boolean);
      form.setValue("hasNumbers", passwordConfig.hasNumbers as boolean);
      form.setValue("hasSymbols", passwordConfig.hasSymbols as boolean);
    }
  }, [isOpen, password, passwordConfig, form]);

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: CreatePasswordAction,
    onSuccess: (data) => {
      toast.success(`Password ${data.title} saved successfully`);
      setIsOpen(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["passwords"] });
    },
    onError: (error) => {
      toast.error(`ERROR: ${(error as Error).message}`);
    },
  });

  const onSubmit: SubmitHandler<PasswordSchemaType> = (
    values: PasswordSchemaType
  ) => {
    mutate(values);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" variant="outline">
          <SaveIcon />
          Save Password
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <SaveIcon />
            Save Password
          </DialogTitle>
          <DialogDescription>
            Save your generated password for future use.
          </DialogDescription>
        </DialogHeader>
        <section className="space-y-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        className="h-12"
                        placeholder="e.g. Gmail, Facebook..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      This is your public display name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        disabled
                        className="h-12 bg-gray-100 font-mono text-gray-800"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="bg-linear-to-r from-blue-50 to-indigo-50 border border-gray-200 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-blue-800 mb-3">
                  Password Configuration
                </h3>
                <div className="space-y-4 text-sm">
                  <p>
                    <span className="font-bold">Length: </span>
                    {passwordConfig.length} characters
                  </p>
                  <PasswordOptionsTags passwordConfig={passwordConfig} />
                </div>
              </div>
            </form>
          </Form>
        </section>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            disabled={isPending}
            onClick={form.handleSubmit(onSubmit)}
            type="submit"
          >
            Save password
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FormSavePassword;
