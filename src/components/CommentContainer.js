
const commentsData = [
    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},]
},]
},
    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},]
},]
},]
},
    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},]
},]
},]
},]
},
    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},
    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},

    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},
    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[    {
    name:"Mohammad Mizan",
    text:"lorem ipusum",
    replies:[]
},]
},]
},]
},]
},]
},
];


const Comment = ({data}) =>{
    const {name,text,replies} = data;
    return(
        <div className="flex h-14 my-2 shadow-lg bg-gray-200 p-2 rounded-lg">
            <img 
            className=" h-8"
            alt="user" 
            src="https://img.freepik.com/premium-photo/round-user-icon-isolated-white-background-black-white-3d-rendering_63135-3893.jpg?semt=ais_hybrid&w=740&q=80"
            />
            <div className="px-4">
                <p className="font-bold"> {name} </p>
                <p> {text} </p>
            </div>
        </div>
    )
}

// using Recursion
const CommentsList = ({comments}) => {
    return comments.map ((comment, index) => (
        <div>
            <Comment key ={index} data={comment} />
            <div className="pl-5 border border-l-black">
                <CommentsList comments={comment.replies}/>
            </div>
        </div>
));
}





const CommentContainer = () =>{
    return(
        <div className="m-2 p-2">
            <h1 className="text-2xl font-bold"> Comments: </h1>
            <CommentsList comments = {commentsData} />
        </div>
    )
}

export default CommentContainer;


// live char >>>> infinite scroll >>>> pagination