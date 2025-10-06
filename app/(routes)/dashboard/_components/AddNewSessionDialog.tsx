"use client"
import React , { useState } from "react"
import axios from "axios"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { DialogClose } from "@radix-ui/react-dialog"
import { ArrowRight, Loader2 } from "lucide-react"
import DoctorAgentCard, { doctorAgent } from "./DoctorAgentCard"
function AddNewSessionDialog() {
    const [note, setNote]=useState<string>();
    const [loading, setLoading]=useState(false);
    const [suggestedDoctors, setSuggestedDoctors] = useState<doctorAgent[]>();
  const OnClickNext = async() => { 
    setLoading(true);
    const result=await axios.post('/api/suggest-doctors',{
        notes: note
    });

    console.log(result.data);
    setSuggestedDoctors(result.data);
    setLoading(false);

  }
  return( 
<Dialog>
  <DialogTrigger>
    <Button className='mt-2'> + Start a Consultation </Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Add Basic Details</DialogTitle>
      <DialogDescription asChild>
        {!suggestedDoctors?<div>
            <h2>Add your symptoms and other details</h2>
            <Textarea placeholder='Describe your symptoms, medical history, and any specific concerns you have. The more details you provide, the better the AI can assist you.' 
            className= ' h-[250px] mt-1' 
            onChange={(e) => setNote(e.target.value)} />
        </div>:<div className='grid grid-cols-3 gap-5'>
          {/* //Suggested Doctors */}
          {suggestedDoctors.map((doctor,index)=>(
            <DoctorAgentCard doctorAgent={doctor} key={index} />
            ))}
        </div>}
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
        <DialogClose><Button variant={"outline"}>Cancel</Button></DialogClose>
        
        {!suggestedDoctors?<Button disabled={!note || loading} onClick={()=>OnClickNext}>
          Next  {loading ? <Loader2 className="animate-spin" />:<ArrowRight/>}</Button>
          :<Button>Start Consultation</Button>}
    </DialogFooter>

  </DialogContent>
</Dialog>
)
}

export default AddNewSessionDialog