// "use client";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"

// import { z } from "zod";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { useEffect } from "react";

// export const formSchema = z.object({
//   endPoint: z.string().url({ message: "Please enter a valid URL" }),
//   method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
//   body: z.string().optional()
// //   .refine()
// });


// export type FormType = z.infer<typeof formSchema>;

// export interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   onSubmit: (value: z.infer<typeof formSchema>) => void;
//   defaultEndPoint?: string;
//   defaultMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
//   defaultBody?: string;
// }

// export const HttpRequestDialog = ({
//   open,
//   onOpenChange,
//   onSubmit,
//   defaultEndPoint,
//   defaultMethod,
//   defaultBody,
// }: Props) => {
//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       endPoint: defaultEndPoint,
//       method: defaultMethod,
//       body: defaultBody,
//     },
//   });

//   useEffect(() =>{
//     if(open){
//         form.reset({
//             endPoint: defaultEndPoint,
//             method: defaultMethod,
//             body: defaultBody
//         })
//     }
//   },[
//     open,defaultEndPoint,defaultMethod,defaultBody
//   ])

// const watchMethod = form.watch("method");
// const showBodyField =["POST", "PUT", "PATCH" ].includes(watchMethod)

// const handleSubmit = (values:z.infer<typeof formSchema>) =>{
//     onSubmit(values),
//     onOpenChange(false)
// }

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>HTTP Request</DialogTitle>
//           <DialogDescription>
//             Configure settings for the HTTP Request node.
//           </DialogDescription>
//         </DialogHeader>
// <Form {...form}>
//   <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8 mt-4">
//     <FormField
//       control={form.control}
//       name="method"
//       render={({ field }) => (
//         <FormItem>
//           <FormLabel>Method</FormLabel>
//             <Select onValueChange={field.onChange} value={field.value}>
//           <FormControl>
//               <SelectTrigger className="w-full">
//                 <SelectValue placeholder="Select a method" />
//               </SelectTrigger>
//           </FormControl>
//               <SelectContent>
//                 <SelectItem value="GET">GET</SelectItem>
//                 <SelectItem value="POST">POST</SelectItem>
//                 <SelectItem value="PUT">PUT</SelectItem>
//                 <SelectItem value="PATCH">PATCH</SelectItem>
//                 <SelectItem value="DELETE">DELETE</SelectItem>
//               </SelectContent>
//             </Select>
//             <FormDescription>
//                 The HTTP method to use for this request
//             </FormDescription>
//             <FormMessage/>
//         </FormItem>
//       )}
//     />
//     <FormField
//       control={form.control}
//       name="endPoint"
//       render={({ field }) => (
//         <FormItem>
//           <FormLabel>Endpoint URL</FormLabel>
//             <FormControl>
//                     <Input
//                         placeholder="http://api.example.com/users/{{httpResponse.id}}"
//                         {...field}
                    
//                     />
//             </FormControl>
//             <FormDescription>
//                Static URL or use {"{{variables}}"} for
//                simple values or {"{{json variable}}"}to
//                stringify objects
//             </FormDescription>
//             <FormMessage/>
//         </FormItem>
//       )}
//     />
//     {showBodyField &&(
//         <FormField
//         control={form.control}
//         name="body"
//           render={({ field }) => (
//         <FormItem>
//           <FormLabel>Request Body</FormLabel>
//             <FormControl>
//                    <Textarea
//   placeholder={`{
//   "userId": "{httpResponse.data.id}",
//   "name": "{httpResponse.data.name}",
//   "items": "{httpResponse.data.items}"
// }`}
//   className="min-h-[120px] font-mono text-sm"
//   {...field}
// />

//             </FormControl>
//             <FormDescription>
//                JSON with template variables.Use {"{{variables}}"} for
//                simple values or {"{{json variable}}"}to
//                stringify objects
//             </FormDescription>
//             <FormMessage/>
//         </FormItem>
//       )}/>
//     )}
//     <DialogFooter className="mt-4">
//             <Button type={'submit'}>
//                 Save
//             </Button>
//     </DialogFooter>
//   </form>
// </Form>
//       </DialogContent>
//     </Dialog>
//   );
// };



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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

// ✅ Schema definition
export const formSchema = z.object({
  endPoint: z.string().url({ message: "Please enter a valid URL" }),
  method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
  body: z.string().optional(),
});

export type FormType = z.infer<typeof formSchema>;

export interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (value: z.infer<typeof formSchema>) => void;
  defaultEndPoint?: string;
  defaultMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  defaultBody?: string;
}

export const HttpRequestDialog = ({
  open,
  onOpenChange,
  onSubmit,
  defaultEndPoint,
  defaultMethod,
  defaultBody,
}: Props) => {
  // ✅ Ensure no undefined values
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      endPoint: defaultEndPoint ?? "",
      method: defaultMethod ?? "GET",
      body: defaultBody ?? "",
    },
  });

  // ✅ Reset form when dialog opens
  useEffect(() => {
    if (open) {
      form.reset({
        endPoint: defaultEndPoint ?? "",
        method: defaultMethod ?? "GET",
        body: defaultBody ?? "",
      });
    }
  }, [open, defaultEndPoint, defaultMethod, defaultBody, form]);

  const watchMethod = form.watch("method");
  const showBodyField = ["POST", "PUT", "PATCH"].includes(watchMethod);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>HTTP Request</DialogTitle>
          <DialogDescription>
            Configure settings for the HTTP Request node.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8 mt-4">
            {/* Method Field */}
            <FormField
              control={form.control}
              name="method"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Method</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value ?? "GET"}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="GET">GET</SelectItem>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="PUT">PUT</SelectItem>
                      <SelectItem value="PATCH">PATCH</SelectItem>
                      <SelectItem value="DELETE">DELETE</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>The HTTP method to use for this request</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Endpoint Field */}
            <FormField
              control={form.control}
              name="endPoint"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Endpoint URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="http://api.example.com/users/{{httpResponse.id}}"
                      {...field}
                      value={field.value ?? ""} // ✅ Controlled input
                    />
                  </FormControl>
                  <FormDescription>
                    Static URL or use {"{{variables}}"} for simple values or {"{{json variable}}"} to stringify objects
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Conditional Body Field */}
            {showBodyField && (
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Request Body</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={`{
  "userId": "{httpResponse.data.id}",
  "name": "{httpResponse.data.name}",
  "items": "{httpResponse.data.items}"
}`}
                        className="min-h-[120px] font-mono text-sm w-full"
                        {...field}
                        value={field.value ?? ""} // ✅ Controlled textarea
                      />
                    </FormControl>
                    <FormDescription>
                      JSON with template variables. Use {"{{variables}}"} for simple values or {"{{json variable}}"} to stringify objects
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Footer Buttons */}
            <DialogFooter className="mt-4">
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
