import { X } from "lucide-react";
import { useState } from "react";

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ComposeModal = ({ isOpen, onClose }: ComposeModalProps) => {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  if (!isOpen) return null;

  return (
     <div className="fixed bottom-4 right-4 w-96 bg-white shadow-2xl rounded-lg  overflow-hidden z-50 flex flex-col">
       <div className="flex justify-between items-center bg-gray-100 px-4 py-2">
         <h2 className="font-semibold text-gray-700">New Message</h2>
         <X className="cursor-pointer" onClick={onClose} />
       </div>

       <div className="flex flex-col p-4 space-y-2">
         <input
            type="text"
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="border-b border-gray-100  px-2 py-1 text-sm outline-none"
         />
         <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border-b border-gray-100 px-2 py-1 text-sm outline-none"
         />
         <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="px-2 py-1 text-sm outline-none resize-none h-32"
         />
         <div className="flex justify-start space-x-2">
           <button
              className="px-4 py-1 rounded bg-blue-500 text-white "
              onClick={() => {
                console.log('submitted');
                onClose();
              }}
           >
             Send
           </button>
         </div>
       </div>
     </div>
  );
};

export default ComposeModal;
