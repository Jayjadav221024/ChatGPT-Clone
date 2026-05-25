import './App.css'
import Chatgpt  from './assets/chatgpt.svg';
import addbtn from './assets/add-30.png';
import msgicn from './assets/message.svg';
import home from './assets/home.svg';
import saved from './assets/bookmark.svg';
import upgarde from './assets/rocket.svg';
import sendbtn from './assets/send.svg';
import usericon from './assets/user-icon.png';
import gptlogo  from './assets/chatgptLogo.svg';
import { sendmsgtoopenai } from './openai';
import { useEffect, useRef, useState } from 'react';


function App() {
 
  const msgend =  useRef(null);
const  [input , setInput ] = useState("");
const  [messages,Setmessage] = useState([
  {
  text: "Hi Please Enter Your Query "  ,
  isbot: true,
}
]);

useEffect(()=>{
  msgend.current.scrollIntoView();
},[messages]);

const handelSend = async()=>{
  const text = input;
  setInput('');
  Setmessage([
    ...messages,
    {text,isbot:false}
  ])
  const res = await sendmsgtoopenai(text);
  Setmessage([...messages,
    {text:input,isbot:false},
    {text:res,isbot:true}
  ]);
}

const handleEnter = async(e)=>{
  if(e.key === 'Enter') await handelSend();
}

const handlequery = async(e)=>{
    const text = e.target.value;
  setInput('');
  Setmessage([
    ...messages,
    {text,isbot:false}
  ])
  const res = await sendmsgtoopenai(text);
  Setmessage([...messages,
    {text:input,isbot:false},
    {text:res,isbot:true}
  ]);
}
  return (
    <>
      <div className='App'>
         <div className='sidebar'>
            <div className="upperside">
                <div className="upperisdetop"><img src={Chatgpt} className='logo'/><span className='brand'>ChatGPT</span></div>
                <button className='midBtn' onClick={()=>{window.location.reload()}}><img src={addbtn}   className='addbtn'/>New Chat</button>
                <div className="uppersidebtn">
                    <button className='query' onClick={handlequery} value={"what Is Programming"}><img src={msgicn}   />What Is Programming</button>
                    <button className='query' onClick={handlequery} value={"How To Use An Api"}><img src={msgicn}   />How To Use An Api</button>
                </div>
            </div>
            <div className="lowerside">
                <div className="listitems"><img src={home}   className='listitemimgs'/>Home</div>
                <div className="listitems"><img src={saved}   className='listitemimgs'/>Saved</div>
                <div className="listitems"><img src={upgarde}   className='listitemimgs'/>Upgarde To Pro</div>
            </div>
         </div>
         <div className="main">
             <div className="chats">
                  {messages.map((messages,i)=>
                    <div key={i} className={messages.isbot ? "chat bot": "chat"}>
                    <img className='chatimg' src={messages.isbot ? gptlogo : usericon}   /><p className=''> {messages.text}</p>
                  </div>
                  )}
                  <div ref={msgend}></div>
             </div>
             <div className="chatfooter">
                <div className="inp">
                   <input type="text" placeholder='Send A Message' value={input} onKeyDown={handleEnter} onChange={(e)=>{setInput(e.target.value)}}/><button className='send' onClick={handelSend}><img src={sendbtn}/></button>
                </div>
                <p>ChatGPT May Produce Inaccurate Information  About People ,Place ,or Fact .ChatGPT August 20 Version</p>
             </div>
         </div>
      </div>
    </>
  )
}

export default App
