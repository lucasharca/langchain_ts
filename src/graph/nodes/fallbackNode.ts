import { AIMessage } from "langchain";
import { type GraphState } from "../graph.ts";

export function fallbackCaseNode(state: GraphState): GraphState {
    const message = "Unknown command. Try 'make this uppercase' or 'convert to lowercase' "
    const fallbackMessage = new AIMessage(message)
    return {
        ...state,
        output: message,
        messages: [
            ...state.messages,
            fallbackMessage
        ]
    }
}