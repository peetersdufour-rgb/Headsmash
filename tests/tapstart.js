// a published page opens with the start picture and waits for a tap ("Tap to start"): this taps it when it shows, and returns whether it did.
// It does not show in older builds, with the music off, or where sound may play at once: then this returns when the start is over
module.exports=async(p,t)=>{const f=()=>{const i=document.getElementById('intro');return !i||i.classList.contains('rdy')},s=p.viewportSize();
  await p.waitForFunction(f,null,{timeout:t||120000,polling:150});if(await p.evaluate(()=>!document.getElementById('intro')))return false;
  await p.waitForTimeout(400);await p.touchscreen.tap(s.width/2,s.height*.7).catch(()=>p.mouse.click(s.width/2,s.height*.7));return true};
