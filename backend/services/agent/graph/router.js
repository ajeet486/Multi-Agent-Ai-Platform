
import { getModel } from "../config/llmModels.js"


export const router=async (state)=>{


const llm=await  getModel("router")


const prompt=`you are an agent router .
available agents:
-chat 
- search
- coding,
- pdf
- ppt 
- vision


rules:
chat : 
general conversation,
explanation,
learning,
questions
  

search:
-current events,
latest information,news,
recent developments,
internet lookup,


coding:
generate code, programming, debugging, code explanation, code optimization, algorithm design, software development, coding best practices, code review, coding challenges, coding tutorials, coding documentation, coding standards, coding frameworks, coding libraries, coding tools, coding languages, coding patterns

pdf:
questions about general pdf content, pdf summarization, pdf extraction, pdf analysis, pdf conversion, pdf editing, pdf annotation, pdf merging, pdf splitting, pdf compression, pdf security, pdf accessibility, pdf metadata, pdf forms, pdf templates,

ppt:
questions about general ppt content, ppt summarization, ppt extraction, ppt analysis, ppt conversion, ppt editing, ppt annotation, ppt merging, ppt splitting, ppt compression, ppt security, ppt accessibility, ppt metadata, ppt forms, ppt templates,

vision:
questions about general vision content, vision,architecture, design, visual analysis, visual storytelling, visual communication, visual aesthetics, visual perception, visual representation, visual hierarchy, visual composition, visual elements, visual principles, visual techniques, visual effects, visual trends, visual research


return only one word:

chat
  search
  coding
   pdf 
   ppt 
   vision

   User Query:
${state.prompt}
`

const response=await llm.invoke(prompt)
console.log("router response",response)
return {
  ...state,
  agent: response.content
  .trim()
  .toLowerCase()
}

}