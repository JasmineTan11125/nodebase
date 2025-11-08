import {channel, topic} from '@inngest/realtime'


export const MANUAL_TRIGGER_CHANNEL_NAME = "manual-trigger-execution";


export const manualTriggerChannel = channel ('manual-trigger-execution').addTopic(
    topic('status').type<{
        nodeId: string;
        status:'loading' | 'success' |'error'
    }>()
)