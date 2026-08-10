import { useState } from "react";

function NewNoteModal({ isOpen, onClose, onCreate } : { isOpen : boolean, onClose : () => void, onCreate : (name : string) => Promise<void>}){
    const [newNoteName, setNewNoteName] = useState("");
    if(!isOpen){
        return null
    }

    async function handleNewNote(e : React.FormEvent){
        e.preventDefault();
        await onCreate(newNoteName);
        setNewNoteName("");
        onClose();
    }

    return(
        <>
            <div className={`fixed inset-0 bg-black z-50 ${isOpen ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none"}`}/>
            
            <div className="fixed inset-0 flex items-center justify-center z-60">
                <form onSubmit={handleNewNote} className="bg-white rounded-lg p-6 flex flex-col gap-4">
                <input type="text" value={newNoteName} placeholder="Enter your note title" onChange={(e) => setNewNoteName(e.target.value)} className="bg-zinc-200 p-0.5 rounded-lg"></input>
                <div className="flex justify-center gap-2">
                    <button type="submit" className="bg-green-400 hover:bg-green-500 hover:cursor-pointer hover:scale-105 rounded-lg p-1">Create</button>
                    <button type="button" onClick={onClose} className="bg-red-400 hover:bg-red-500 hover:cursor-pointer hover:scale-105 rounded-lg p-1">Cancel</button>
                </div>
            
                </form>
            </div>
            
        </>
    )
    
}

export default NewNoteModal