import { getModel } from "../config/llmModels.js"
export const chat =async(state)=>{
  const llm =getModel("chat")
const systemPrompt=`you are an intelligent ai assistant `

  const response= await llm.invoke([
    {
      "role":"system",
      "content":systemPrompt
    },
    {
      "role":"user",
      "content":state.prompt
    }
  ])

  return {
    ...state,
    aiResponse: response.content
  }
}