"use client";

import { useQuery } from "@tanstack/react-query";
import { GetPasswordsAction } from "../_actions/get-passwords.action";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyIcon } from "lucide-react";
import { toast } from "sonner";
import PasswordOptionsTags from "./password-options-tags";
import PasswordDeleteDialog from "./password-delete-dialog";

const PasswordList = () => {
  const { data, error, isPending } = useQuery({
    queryKey: ["passwords"],
    queryFn: GetPasswordsAction,
  });

  const handleCopy = (password: string) => {
    navigator.clipboard.writeText(password).then(() => {
      toast.success("Password copied to clipboard!");
    });
  };

  if (isPending) {
    return <p className="text-center text-gray-500">Loading passwords...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-500">
        Error loading passwords: {(error as Error).message}
      </p>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <section className="text-center space-y-1">
        <h2 className="text-2xl font-bold text-gray-700">Saved Passwords</h2>
        <p className="text-sm text-gray-500">
          Manage your saved passwords securely.
        </p>
      </section>
      <section className="space-y-4">
        {data.map((item) => (
          <Card key={item.id} className="p-4">
            <CardContent className="p-4 flex justify-between items-center gap-4">
              <section>
                <p className="font-bold text-gray-800">Title: {item.title}</p>
                <p className="text-sm text-gray-500 my-2">
                  Password Length:{" "}
                  <span className="font-bold">{item.length}</span>
                </p>
                <PasswordOptionsTags passwordConfig={{ ...item }} />
              </section>
              <section className="flex flex-col space-y-2">
                <Button
                  className="cursor-pointer"
                  onClick={() => handleCopy(item.decryptedPassword)}
                >
                  <CopyIcon />
                  Copy
                </Button>
                <PasswordDeleteDialog id={item.id} />
              </section>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
};

export default PasswordList;
