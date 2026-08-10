import { useState, useEffect, useRef } from "react"
import { Link, useParams } from "react-router-dom";

interface Note{
    id: number;
    name: string;
    textBody: string;
    createdAt: string;
}

function NotePage(){

    const [note, setNote] = useState<Note>();
    const [title, setTitle] = useState("");
    const [saveStatus, setSaveStatus] = useState<"Saved" | "Saving...">("Saved")
    const { id } = useParams();
    const editorRef = useRef<HTMLDivElement>(null);
    useEffect( () => {
        const fetchNote = async () => {
            try{
                const response = await fetch(`http://localhost:8080/notes/${id}`)
                const data = await response.json();
                setNote(data);
                setTitle(data.name);
            } catch (error){
                console.log(error)
            }
        }

        fetchNote();
    },[id])

    const save = async (currentTitle : string) => {
        if(!editorRef.current || !note){
            return;
        }
        const updatedNote = {
            ...note,
            name : currentTitle,
            textBody : editorRef.current.innerHTML,
        };

        try{
            await fetch(`http://localhost:8080/notes/${id}`, {
                method: "PUT",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedNote),
            })
            setSaveStatus("Saved")
        } catch (error){
            console.log(error);
        }
    }

    const timeoutRef = useRef<number | null>(null);
    const handleInput = () => {
        setSaveStatus("Saving...")
        if(timeoutRef.current){
            clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = window.setTimeout(() => {
            save(title);
        }, 1000);
    };

    const handleTitleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        setSaveStatus("Saving...");
        if(timeoutRef.current){
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
            save(e.target.value)
        }, 1000)
    }

    useEffect(() => {
        if (editorRef.current && note) {
            editorRef.current.innerHTML = note.textBody;
        }
    }, [note]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);



    if(!note){
        return(
            <h1>Loading...</h1>
        )
    }
    return(
        <div className="min-h-screen bg-gray-100">
            <div className="mx-auto max-w-6xl px-6 py-8">
                <div className="relative w-full h-fit flex flex-col items-center justify-center p-6">
                <input value={title} className="text-4xl font-bold text-center bg-transparent border-none outline-none" onChange={ (e) => {
                    handleTitleChange(e);
                }}></input>
                <text className="mt-2 text-sm text-gray-500">{saveStatus}</text>
                <Link to={"/"}>
                    <button className="absolute top-5 left-5 p-4 bg-green-400 hover:bg-green-500 hover:scale-105 rounded-md">Home</button>
                </Link>
                </div>
                <div contentEditable className="mt-8 min-h-150 rounded-xl border bg-white p-8 shadow-lg focus:outline-none" ref={editorRef} suppressContentEditableWarning onInput={ handleInput }></div>
            </div>
            
        </div>
    )
}

export default NotePage