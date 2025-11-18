"use client"

import { createId } from "@paralleldrive/cuid2"
import { useReactFlow } from "@xyflow/react"
import {
  GlobeIcon,
  MousePointerIcon,
} from "lucide-react"

import { useCallback } from "react"
import { toast } from "sonner"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { NodeType } from "../../prisma/prisma/generated/client"
import { Separator } from "./ui/separator"

export type NodeTypeOptions = {
  type: NodeType
  label: string
  description: string
  icon: React.ComponentType<{ className?: string }> | string
}

const triggerNodes: NodeTypeOptions[] = [
  {
    type: NodeType.MANUAL_TRIGGER,
    label: "Trigger manually",
    description:
      "Run the flow on clicking a button. Good for getting started quickly",
    icon: MousePointerIcon,
  },
  {
    type: NodeType.GOOGLE_FORM_TRIGGER,
    label: "Google Form",
    description:
      "Runs the flow when a Google Form is submitted",
    icon: "/logos/googleform.svg",
  },
  {
    type: NodeType.STRIPE_TRIGGER,
    label: "Stripe Event",
    description:
      "Runs the flow when a Stripe Event is captured",
    icon: "/logos/stripe.svg",
  },
]

const executionNodes: NodeTypeOptions[] = [
  {
    type: NodeType.HTTP_REQUEST,
    label: "HTTP Request",
    description: "Makes an HTTP request",
    icon: GlobeIcon,
  },
  {
    type: NodeType.GEMINI,
    label: "Gemini",
    description: "Uses Google to generate text",
    icon: '/logos/gemini.svg',
  },
  {
    type: NodeType.OPENAI,
    label: "OpenAI",
    description: "Uses OpenAI to generate text",
    icon: '/logos/openai.svg',
  },
  {
    type: NodeType.ANTHROPIC,
    label: "Anthropic",
    description: "Uses Anthropic to generate text",
    icon: '/logos/anthropic.svg',
  },
  {
    type: NodeType.DISCORD,
    label: "Discord",
    description: "Send a message to Discord",
    icon: '/logos/discord.svg',
  },
  {
    type: NodeType.SLACK,
    label: "Slack",
    description: "Send a message to Slack",
    icon: '/logos/slack.svg',
  },
]

interface NodeSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

export function NodeSelector({
  open,
  onOpenChange,
  children,
}: NodeSelectorProps) {

    const {setNodes, getNodes, screenToFlowPosition} = useReactFlow()

        const handleNodeSelect = useCallback((selection: NodeTypeOptions) =>{

            // check if trying to add a manual trigger when one already exists
                if(selection.type === NodeType.MANUAL_TRIGGER){
                        const nodes = getNodes();
                        const hasmanualTrigger = nodes.some(
                            (node) => node.type === NodeType.MANUAL_TRIGGER
                        );

                        if(hasmanualTrigger){
                            toast.error(" Only one manual trigger is allowed per workflow")
                            return;
                        }
                }
                   setNodes((nodes) => {

                            const hasInitialTrigger = nodes.some(
                                (node) => node.type === NodeType.INITIAL,
                            );

                            const centerX = window.innerWidth/2;
                            const centerY = window.innerHeight/2

                            const flowPositions = screenToFlowPosition({
                                x: centerX +(Math.random() -0.5)*200,
                                y: centerY +(Math.random() -0.5)*200,
                            })

                            const newNode ={
                                id: createId(),
                                data:{},
                                position: flowPositions,
                                type: selection.type,
                            };
                            if(hasInitialTrigger){
                                return[newNode];
                            }

                            return[...nodes,newNode]
                        })

                        onOpenChange(false);


        },[
            setNodes, getNodes, onOpenChange, screenToFlowPosition
        ])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>What triggers this workflow?</SheetTitle>
          <SheetDescription>
            A trigger is a step that starts your workflow.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-4 space-y-2">
          {triggerNodes.map((nodeType) => {
            const Icon = nodeType.icon

            return (
              <div
                key={nodeType.type}
                className="w-full flex items-center gap-4 p-4 rounded-md cursor-pointer border-l-2 border-transparent hover:border-l-primary transition"
                onClick={() => {
                  handleNodeSelect(nodeType)
                }}
              >
                {typeof Icon === "string" ? (
                  <img
                    src={Icon}
                    alt={nodeType.label}
                    className="size-5 object-contain rounded-sm"
                  />
                ) : (
                  <Icon className="size-5" />
                )}
                <div className="flex flex-col items-start">
                  <span className="font-medium text-sm">{nodeType.label}</span>
                  <div className="text-sm text-muted-foreground">
                    {nodeType.description}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <Separator/>
        <div className="mt-4 space-y-2">
          {executionNodes.map((nodeType) => {
            const Icon = nodeType.icon

            return (
              <div
                key={nodeType.type}
                className="w-full flex items-center gap-4 p-4 rounded-md cursor-pointer border-l-2 border-transparent hover:border-l-primary transition"
                onClick={() => {
                  handleNodeSelect(nodeType)
                }}
              >
                {typeof Icon === "string" ? (
                  <img
                    src={Icon}
                    alt={nodeType.label}
                    className="size-5 object-contain rounded-sm"
                  />
                ) : (
                  <Icon className="size-5" />
                )}
                <div className="flex flex-col items-start">
                  <span className="font-medium text-sm">{nodeType.label}</span>
                  <div className="text-sm text-muted-foreground">
                    {nodeType.description}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </SheetContent>
    </Sheet>
  )
}
