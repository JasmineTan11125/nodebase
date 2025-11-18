"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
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
import { Input } from "@/components/ui/input";

import { z } from "zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Select,SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

import Image from "next/image";
import { useCredentailsByType } from "@/features/credentials/hooks/use-credentials";
import { CredentialType } from "../../../../../prisma/prisma/generated"


 
export const formSchema = z.object({
  variableName: z
    .string()
    .min(1, {
      message: "variable name is required",
    })
    .regex(/^[A-Za-z_$][A-Za-z0-9_$]*$/, {
      message:
        "Variable name must start with a letter or underscore and contain only letters,numbers and underscores",
    }),
  credentialId:z.string().min(1,"Credential is required") ,
  systemPrompt: z.string().optional(),
  userPrompt: z.string().min(1, "User Prompt Required"),
});

export type anthropciFormValues = z.infer<typeof formSchema>;

export interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (value: z.infer<typeof formSchema>) => void;
  defaultValues?: Partial<anthropciFormValues>;
}

export const AnthropicDialog = ({
  open,
  onOpenChange,
  onSubmit,
  defaultValues = {},
}: Props) => {

  
   const {
      data: credentials, isLoading: isLoadingCrdentials
    } = useCredentailsByType( CredentialType.ANTHROPIC)
  
  
  // ✅ Ensure no undefined values
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      variableName: defaultValues.variableName || "",
  credentialId:defaultValues.credentialId || "",
      systemPrompt: defaultValues.systemPrompt || "",
      userPrompt: defaultValues.userPrompt || "",
    },
  });

  // ✅ Reset form when dialog opens
  useEffect(() => {
    if (open) {
      form.reset({
        variableName: defaultValues.variableName || "",
 credentialId:defaultValues.credentialId || "",
        systemPrompt: defaultValues.systemPrompt || "",
        userPrompt: defaultValues.userPrompt || "",
      });
    }
  }, [open, defaultValues, form]);

  const watchvariableNName = form.watch("variableName") || "myAnthropicAPI";

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Anthropic Configurations</DialogTitle>
          <DialogDescription>
            Configue AI model and prompts for this node
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-8 mt-4"
          >
            {/* Variable Name*/}
            <FormField
              control={form.control}
              name="variableName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Variable Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="myApiCall"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormDescription>
                    Use this name to reference the result in other node:{" "}
                    {"    "}
                    {`{{${watchvariableNName}.text}}`}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

                      <FormField
  control={form.control}
  name="credentialId"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Anthripic Credential</FormLabel>
      <Select
        onValueChange={field.onChange}
        value={field.value}          // ✅ required
        disabled={isLoadingCrdentials || !credentials?.length}
      >
        <FormControl>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a credential" />
          </SelectTrigger>
        </FormControl>

        <SelectContent>
          {credentials?.map((option) => (
            <SelectItem key={option.id} value={option.id}>
              <div className="flex items-center gap-2">
                <Image
                  src="/logos/anthropic.svg"
                  alt="Gemini"
                  width={16}
                  height={16}
                />
                {option.name}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <FormMessage />
    </FormItem>
  )}
/>
            <FormField
              control={form.control}
              name="systemPrompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>System Prompt (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="You are a helpful assistant"
                      className="min-h-[80px] font-mono text-sm "
                      {...field}
                      value={field.value ?? ""} // ✅ Controlled textarea
                    />
                  </FormControl>
                  <FormDescription>
                    Sets the behavior of the assistant. Use {"{{variables}}"} for
                    simple values or {"{{json variable}}"}to stringify objects
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="userPrompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Summarize this text:{{json httpResponse.data}}
                        "
                      className="min-h-[120px] font-mono text-sm "
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormDescription>
                    The prompt to send to the AI. Use {"{{variables}}"} for
                    simple values or {"{{json variable}}"}to stringify objects
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Footer Buttons */}
            <DialogFooter className="mt-4">
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
