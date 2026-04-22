function FinishScreen({points,maxPoints, dispatch}){
    const percentage = (points/ maxPoints) * 100;
    let emoji;
    if(percentage === 100) emoji = "🥇"
    if(percentage >= 80 && percentage < 100) emoji = "🥈"
    if(percentage >= 50 && percentage < 80) emoji = "🥉"
    if(percentage >= 0 && percentage < 50) emoji = "🤦"
   const notify = percentage === 100 ? "You're a Pro in React!" : percentage >= 80 ? "You have good knowledge, keep it up!" : percentage >= 50 ? "You need to improve more in React" : "Score is low. Retry the test!";

    return(
        <>
        <p className="result">
          <span>{emoji}</span>  You scored <strong>{points}</strong> out of {maxPoints} ({Math.ceil(percentage)}%) 
        </p>
        <p className="resultadvise">
            <strong>{notify}</strong>
        </p>
        <button className="btn btn-ui" onClick={()=> dispatch({type: "restart"})}>
          Restart
        </button>
        </> 
        
    )
}

export default FinishScreen