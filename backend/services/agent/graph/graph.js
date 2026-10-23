
import {stateGraph} from "@langchain/langgraph"
import {agentState} from "./state.js"
import { router } from "./router.js"
import { chat } from "../agents/chat.agents.js"
import { search } from "../agents/search.agent.js"
import { coding } from "../agents/coding.agent.js"
import { pdf } from "../agents/pdf.agent.js"
import { ppt } from "../agents/ppt.agent.js"
import { imageGen } from "../agents/vision.agent.js"

const workflow=new stateGraph(agentState) 

workflow.addNode("router",router)
workflow.addNode("chat",chat)
workflow.addNode("search",search)
workflow.addNode("coding",coding)
workflow.addNode("pdf",pdf)
workflow.addNode("ppt",ppt)
workflow.addNode("vision",imageGen)



workflow.addEdge("_start_","router")
workflow.addConditionalEdge("router",(state)=>{
  switch(state.agent){
    case "chat":
      return "chat"
    case "search":
      return "search"
    case "coding":
      return "coding"
    case "pdf":
      return "pdf"
    case "ppt":
      return "ppt"
    case "vision":
      return "vision"
  }
},{
  chat : "chat",
  search : "search",
  coding : "coding",
  pdf : "pdf",
  ppt : "ppt",
  vision : "vision"
})

workflow.addEdge("search","chat")

workflow.addEdge("chat","_end_")
workflow.addEdge("coding","_end_")
workflow.addEdge("pdf","_end_")
workflow.addEdge("ppt","_end_")
workflow.addEdge("vision","_end_")


 export const graph=workflow.compile()

