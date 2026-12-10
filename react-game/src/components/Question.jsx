// child component Question just recieve info from Parents (App.jsx) and display 
function Question(props) {
    return (
        // just display a question
        <p> {props.question} </p>
    )
}
export default Question