
import './App.css'



  function Question({question}){
    return <h2>{question}</h2>
  }
  function Options({options}){
    return (
      <ul>
       {options.map((option, index)=>(
        <button key={index}>{option}</button>
       ))}
      </ul>
    )
  }

  function Quiz(){
    const options = ['5','50','25','55']
    return (
      <>
        <Question question="What is 5 multiply by 5"/>
        <Options options={options} />
      </>
   
    )
}
  
function Homepage() {
  return (
    <div>
      <Quiz />
    </div>
  );
}

export default Homepage
