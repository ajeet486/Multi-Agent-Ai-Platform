import React from 'react'
import { PanelLeftIcon, PenBoxIcon, Plus,MessageSquare,User, Coins, LogOut } from "lucide-react"
import {useState,useEffect} from "react"
import { getConversations } from '../features/getConversations';
import { useDispatch,useSelector } from 'react-redux';
import { createConversation } from '../features/createConversation';
import logOut from '../features/logOut';  
import {setConversations,addConversation,setSelectedConversation} from '..reduxconversationSlice';






function SideBar() {

  const [collapsed,setCollapsed]=useState(false);
const dispatch=useDispatch()
const [imageError,setImageError]=useState(false)
const {conversations,selectedConversation}=useSelector((state)=>state.conversation)
 const {userData}=useSelector((state)=>state.user)
  useEffect(()=>{
    const getConv=async ()=>{
     const data= await getConversations()
     console.log("API response:", data);
      console.log("Is array:", Array.isArray(data));
console.log(data);
     dispatch(setConversations(data))
    }
    getConv()
  },[userData?._id])  

  const handleCreateConversation =async ()=>{
  try {
    const data = await createConversation();
    dispatch(addConversation(data));
  } catch (error) {
    console.error("Failed to create conversation:", error);
  }
  }


if(collapsed){
    return (
      <div className='hidden lg:flex items-center flex-col h-screen w-[56px]  bg-[#0d0f14] border-r border-white/[0.06]'>
<button className='flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer mt-4' onClick={()=> setCollapsed(false)}>
  <PanelRightIcon/>
</button>
<button className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer " onClick={handleCreateConversation}>
  <Plus size={17}/>
</button>

<div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-10">
  {conversations.map((conv, i) => {
    const isActive = selectedConversation?._id === conv?._id;

    return (
      <div
      onClick={()=>dispatch(setSelectedConversation(conv))}
       
        className={`flex items-center gap-2.5 cursor-pointer my-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 ${
          isActive
            ? "bg-indigo-500/10 border-indigo-500/[0.18]"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className={`flex items-center gap-2.5 cursor-pointer my-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 w-[20px] h-[20px]${
          isActive
            ? "bg-indigo-500/10 border-indigo-500/[0.18]"
            : "bg-transparent border-transparent"
        }`}>
        <MessageSquare size={13}/>
        </div>
        
       
      </div>
    );
  })}
</div>

// icon
<div className="relative shrink-0">
  {(userData?.avatar && !imageError)
   ?
  <image 
  className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25 '
  src={userData.avatar} onError={()=>setImageError(true)} alt="Avatar"/>
   :
<div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
   <User size={15} className="text-slate-400"/>
   </div>
   }

  
  </div>

      </div>
    )

  }


  return (
    <div className='fixed lg:static inset-y-0 left-0 z-50 w-[270px] h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.06]' >

      <div className='flex flex-col h-full'>


<div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]">
<div className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer" onClick={()=> setCollapsed(true)}>
  <PanelLeftIcon></PanelLeftIcon>
</div>
<span className="text-[16px] font-semibold text-slate-100 tracking-tight flex-1">CortexAI</span>
<span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide">free</span>
<button className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer" 
onClick={()=>{
handleCreateConversation()
}}
  ><PenBoxIcon/>
</button>
</div>


<div className="px-4 pt-4 pb-1">
   <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150"
   onClick={()=>handleCreateConversation()}>
    <Plus size={15}/>
    New Chat
   </button>
</div>

{conversations.length==0 
?
<div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
  No Recent Conversations
  </div>
  :
  (
    <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
      Recents
    </div>
  )}
  
<div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
  {conversations.map((conv, i) => {
    const isActive = selectedConversation?._id === conv?._id;

    return (
      <div
      onClick={()=>dispatch(setSelectedConversation(conv))}
       
        className={`flex items-center gap-2.5 cursor-pointer my-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 ${
          isActive
            ? "bg-indigo-500/10 border-indigo-500/[0.18]"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className={`flex items-center gap-2.5 cursor-pointer my-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 ${
          isActive
            ? "bg-indigo-500/10 border-indigo-500/[0.18]"
            : "bg-transparent border-transparent"
        }`}>
        <MessageSquare size={13}/>
        </div>
        <span className={`text-[13px] font-medium truncate ${isActive ? "text-slate-100":
        "text-slate-300"}`}>{conv?.title || "New Chat" }</span>
       
      </div>
    );
  })}
</div>


<div className="mx-2.5 h-px bg-white/[0.06]"/>
<div className="px-3.5 py-3.5">
  {userData ? (
    <div className='flex items-center gap-2.5 cursor-pointer  rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-colors duration-150'> 

<div className="relative shrink-0">
  {(userData?.avatar && !imageError)
   ?
  <image 
  className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25 '
  src={userData.avatar} onError={()=>setImageError(true)} alt="Avatar"/>
   :
<div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
   <User size={15} className="text-slate-400"/>
   </div>
   }

  
  </div>

  <div className="flex-1 min-w-0">
    <p className="text-[13.5px] font-semibold text-slate-100 truncate">{userData?.name || "User"}</p>
    <p className="text-[12px] text-slate-400 mt-px">Free Plan</p>
  </div>

  <div className="flex gap-1">
<button className='flex items-center justify-center w-7 h-7 rounded-[7px] text-slate-500 hover:bg-white/[0.06] hover:text-yellow-600  duration-150 bg-transparent border-none cursor-pointer transition-all hover:text-slate-400'>
  <Coins/>
</button>

<button className='flex items-center justify-center w-7 h-7 rounded-[7px] text-slate-500 hover:bg-white/[0.06] hover:text-yellow-600  duration-150 bg-transparent border-none cursor-pointer transition-all hover:text-slate-400'onClick={()=> {
  logOut();
  dispatch(setUserData(null));
}}>
  <LogOut size={16}/>
</button>


  </div>
    </div>
    ): <button className='w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150'>
      Login
      </button>
      }
</div>
      </div>
    </div>
  )


  
  
}

export default SideBar