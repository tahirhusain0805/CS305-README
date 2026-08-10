import Note from "../components/Note"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import NewNoteModal from "../components/NewNoteModal";

interface Note{
    id: number;
    name: string;
    textBody: string;
    createdAt: string;
}

function HomePage(){

    const [notes, setNotes] = useState<Note[]>([]);
    const[isModal, setIsModal] = useState(false);

    useEffect( () => {
        const fetchNotes = async () => {
            try {
                const response = await fetch('http://localhost:8080/notes');
                const data = await response.json();
                setNotes(data);
            } catch (error){
                console.log(error);
            }
        };

        fetchNotes();
    }, []);

    const deleteNote = async (id : number) => {
        try{
            await fetch(`http://localhost:8080/notes/${id}`,{
                method:"DELETE",
            });

            setNotes(prevNotes => prevNotes.filter(note => note.id !== id))
        } catch(error){
            console.log(error)
        }
    }

    const createNote = async (name : string) => {
        try{
            const response = await fetch('http://localhost:8080/notes', {
                method:"POST",
                body:JSON.stringify({name}),
                headers: {
                    "Content-Type": "application/json",
                }
            });

            const newNote = await response.json();
            setNotes((prevNotes) => [
                ...prevNotes,
                newNote,
            ])
        } catch(error){
            console.log(error)
        }


    }
    return(
        <div>
            <div className="relative w-full h-fit flex flex-col items-center">
            <button className="absolute font-sans rounded-md top-5 right-10 bg-green-400 p-2 hover:cursor-pointer hover:bg-green-500 transition hover:scale-105" onClick={() => setIsModal(true)}>Create new note</button>
            <NewNoteModal isOpen={isModal} onClose={() => setIsModal(false)} onCreate={createNote}></NewNoteModal>
            <h1 className="pt-8 text-4xl font-sans">Welcome to your notes page!</h1>
            <h2 className="pt-4 text-2xl font-sans">Choose from your notes below</h2>
            </div>

            <div className="grid grid-cols-4 gap-4 pt-6 mx-4">
                {notes.map( note => (
                    <div className="relative w-full h-50 rounded-2xl bg-zinc-100 shadow-2xl hover:scale-105 hover:bg-zinc-200 transition">
                        <Link to={`/note/${note.id}`} key={note.id} className="block w-full h-full rounded-2xl p-6">
                            <Note title= {note.name} date = {new Date(note.createdAt)}/>
                        </Link>

                        <button className="absolute top-5 right-5 z-5 rounded-md bg-red-500 px-3 py-1 text-white hover:bg-red-600 hover:cursor-pointer hover:scale-105 ease-in-out duration-200" onClick={() => deleteNote(note.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
        
    )
}

export default HomePage