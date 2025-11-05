"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CaseUpper,
  CopyIcon,
  CaseLower,
  ArrowUp01,
  Hash,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { generatePassword, PasswordConfig } from "@/lib/password";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import FormSavePassword from "./form-save-password";

const options = [
  {
    key: "hasUppercase",
    label: "Uppercase (A-Z)",
    icon: <CaseUpper />,
  },
  {
    key: "hasLowercase",
    label: "Lowercase (a-z)",
    icon: <CaseLower />,
  },
  {
    key: "hasNumbers",
    label: "Numbers (0-9)",
    icon: <ArrowUp01 />,
  },
  {
    key: "hasSymbols",
    label: "Symbols (!@#$...)",
    icon: <Hash />,
  },
] as const;

const FormCreatePassword = () => {
  const [password, setPassword] = useState(() => generatePassword());

  const form = useForm<PasswordConfig>({
    defaultValues: {
      hasLowercase: true,
      hasUppercase: true,
      hasNumbers: true,
      hasSymbols: true,
      length: 8,
    },
  });

  const handleCopyPassword = () => {
    console.log("here");
    // Logic to copy the generated password
    navigator.clipboard.writeText(password).then(() => {
      toast.success("Password copied to clipboard!");
    });
  };

  const handleGeneratePassword = () => {
    const values = form.getValues();
    const newPassword = generatePassword(values);
    setPassword(newPassword);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <header className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-700">Password Generator</h1>
        <p className="text-gray-500">Create safety and custom passwords.</p>
      </header>
      <Card className="bg-linear-to-r from-gray-900 to-gray-800">
        <CardContent className="flex items-center justify gap-4">
          <div className="flex-1 min-w-80">
            <p className="text-sm text-slate-400 mb-1">
              Your password generated:
            </p>
            <p className="text-xl font-mono break-all text-green-400 leading-relaxed">
              {password}
            </p>
          </div>
          <Button
            onClick={handleCopyPassword}
            className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <CopyIcon />
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Password Settings
          </h2>
          <Form {...form}>
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit(handleGeneratePassword)}
            >
              <FormField
                control={form.control}
                name="length"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Password Length
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="number"
                        className="text-center text-lg font-semibold h-12"
                        min={4}
                        max={128}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">
                  Include characters
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {options.map(({ key, label, icon }) => (
                    <FormField
                      key={key}
                      control={form.control}
                      name={key}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <span className="text-xl">{icon}</span>
                            <div>
                              <p>{label}</p>
                            </div>
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button type="submit">
                  <ShieldCheck /> Generate Password
                </Button>
                <FormSavePassword
                  password={password}
                  passwordConfig={form.getValues()}
                />
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormCreatePassword;
