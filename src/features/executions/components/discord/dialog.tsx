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
    username: z.string().optional(),
    content:z
          .string()
          .min(1, "Message content is required")
          .max(2000, "Discord message cannot exceed 2000 characters"),

    webhookUrl: z.string().min(1,"Webhook URL is required")
});

export type DiscordFormValues = z.infer<typeof formSchema>;

export interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (value: z.infer<typeof formSchema>) => void;
  defaultValues?: Partial<DiscordFormValues>;
}

export const DiscordDialog = ({
  open,
  onOpenChange,
  onSubmit,
  defaultValues = {},
}: Props) => {

   
  // ✅ Ensure no undefined values
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {  
      variableName: defaultValues.variableName || "",
      username:defaultValues.username || "",
      content: defaultValues.content || "",
      webhookUrl: defaultValues.webhookUrl || "",
    },
  });

  // ✅ Reset form when dialog opens
  useEffect(() => {
    if (open) {
      form.reset({
        variableName: defaultValues.variableName || "",
 username:defaultValues.username || "",
        content: defaultValues.content || "",
        webhookUrl: defaultValues.webhookUrl || "",
      });
    }
  }, [open, defaultValues, form]);

  const watchvariableNName = form.watch("variableName") || "myDiscord";

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Discord Configurations</DialogTitle>
          <DialogDescription>
                Configure the Discord webhook settings for this node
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
                      placeholder="myDiscord"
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
  name="webhookUrl"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Webhook URL</FormLabel>
    
      <FormControl>
        <Input
          placeholder="http://discord.com/api/webhooks/..."
        {...field}
        />
      </FormControl>
      <FormDescription>
          Get this form Discord: channel Setttings -{">"} Integrations  -{">"} Webhooks
      </FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>


            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Summary:{{myGemini.text}}"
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
  name="username"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Bot username(Optioanal)</FormLabel>
    
      <FormControl>
        <Input
          placeholder="workflow Bot"
        {...field}
        />
      </FormControl>
      <FormDescription>
          Override the webhook's default username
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
