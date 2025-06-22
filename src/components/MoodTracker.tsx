"use client";
import {motion} from "framer-motion";
import {useDashboardStore} from "@/lib/store/useDashboardStore";

const emoji= ["😁","😐","😣","😤","😴"];

export default function MoodTracker()   {
    const {moodIndex, setMood} = useDashboardStore();
    return(
        <>
            <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg">
                <h3 className="text-lg font-semibold mb-3">How are you feeling today?</h3>
                <div className="flex justify-around items-center gap-4">
                    {emoji.map((emoji,i)=>(
                        <motion.divkey{i} whileTap={{scale: 1.3}}
                        className={'text-3xl cursor-pointer transition-all ${moodIndex === i?"scale-125":"opacity-80"'}
                        onClick= {()=>setMood(i)}>
                            {emoji}
                        </motion.divkey>
                    ))}
                </div>
            </div>
        </>
    );
}