import Button from "./Button";

const ButtonList = () =>{
    const list = ["All" ,"Gaming" ,"Songs" ,"Live" ,"Cricket" ,"News" ,"Cooking","Cricket" ,"News" ,"Cooking","Cricket" ,"News" ,"Cooking"] 
    
      return (
        <div className="flex">
          {
            list.map((name ,index) => (
              <Button name={name} key={index}/>
            ))}
        </div>
);
}

export default ButtonList;


// never use index as a key
// Build > < very easy
// Axious -> read but end the end use fetch
// unlimated scrolling
// make it for one then scale it
// search -> jump to video
// link
// useSerchParam vs param