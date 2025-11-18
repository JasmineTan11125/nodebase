
import { NodeExecutor } from "../type";
import { manualTriggerExecutor } from "@/features/triggers/components/manual-trigger/executor";
import { httpRequestExecutor } from "../components/http-request/executor";
import { googleFormTriggerExecutor } from "@/features/triggers/components/google-form-trigger/executor";
import { stripeTriggerExecutor } from "@/features/triggers/components/stripe-trigger/executor";
import { GeminiExecuter } from "../components/gemini/executor";
import { OpenAIExecuter } from "../components/openai/executor";
import { anthropicExecuter } from "../components/anthropic/executor";
import { discordExecuter } from "../components/discord/executor";
import { SlackExecuter } from "../components/slack/executor";
import { NodeType } from "../../../../prisma/prisma/generated/client";

export const executorRegistry : Record<NodeType,NodeExecutor> ={
    [NodeType.MANUAL_TRIGGER]:manualTriggerExecutor,
    [NodeType.INITIAL]: manualTriggerExecutor,
    [NodeType.HTTP_REQUEST]: httpRequestExecutor, 
    [NodeType.GOOGLE_FORM_TRIGGER]:googleFormTriggerExecutor,
    [NodeType.STRIPE_TRIGGER]:stripeTriggerExecutor,
    [NodeType.GEMINI]: GeminiExecuter,
    [NodeType.ANTHROPIC]: anthropicExecuter, //todo fix later
    [NodeType.OPENAI]: OpenAIExecuter ,
    [NodeType.DISCORD]: discordExecuter,
    [NodeType.SLACK]: SlackExecuter

}


export const getExecutor=(type: NodeType):NodeExecutor =>{
    const executor =executorRegistry[type];

    if(!executor){
        throw new Error(`No executor found for node type: ${type}`)
    }

    return executor
}