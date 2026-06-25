
const VideoCard = ({info}) => {
    // console.log(info);
    const {snippet, statistics} = info;
    const {channelTitle,tilte,thumbnails} = snippet;
    return(
        
    <div className="p-2 ,m-2 s-72 shadow-lg">
        <img alt="thumbnail" src={thumbnails.medium.url} 
        className="rounded-lg"/>
        <ul>
            <li className="font-bold"> {tilte} </li>
            <li> {channelTitle} </li>
            <li> {statistics.viewCount} </li>
        </ul>

    </div>
    );
}

export default VideoCard;

















