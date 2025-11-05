"use client";

import { PasswordConfig } from "@/lib/password";
import { Badge } from "@/components/ui/badge";

interface Props {
  passwordConfig: PasswordConfig;
}

const PasswordOptionsTags = ({ passwordConfig }: Props) => {
  return (
    <div className="flex flex-wrap gap-2">
      {[
        {
          condition: passwordConfig.hasUppercase,
          label: "Uppercase",
        },
        {
          condition: passwordConfig.hasLowercase,
          label: "Lowercase",
        },
        {
          condition: passwordConfig.hasNumbers,
          label: "Numbers",
        },
        {
          condition: passwordConfig.hasSymbols,
          label: "Symbols",
        },
      ]
        .filter((item) => item.condition)
        .map((item, index) => (
          <Badge key={index}>{item.label}</Badge>
        ))}
    </div>
  );
};

export default PasswordOptionsTags;
