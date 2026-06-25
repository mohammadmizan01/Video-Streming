
const ChatMessage = ({name, message}) =>{
    return (
        <div className="flex items-center shadow-sm py-2 border-b-2 border-red-200"> 
            <img 
            className=" h-8"
            alt="user" 
            src="https://img.freepik.com/premium-photo/round-user-icon-isolated-white-background-black-white-3d-rendering_63135-3893.jpg?semt=ais_hybrid&w=740&q=80"
            />
        <span className="font-bold px-2" > {name} </span>
        <span> {message} </span>
        </div>
    );
};

export default ChatMessage;
