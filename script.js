const questions  = [
    
        {
        que: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "High Text Machine Language",
        c: "Hyperlinks and Text Markup Language",
        d: "Home Tool Markup Language",
        correct: "a"
    },
    {
        que: "Which HTML tag is used to create a hyperlink?",
        a: "<link>",
        b: "<a>",
        c: "<href>",
        d: "<url>",
        correct: "b"
    },
    {
        que: "Which tag is used to insert an image in HTML?",
        a: "<image>",
        b: "<img>",
        c: "<src>",
        d: "<picture>",
        correct: "b"
    },
    {
        que: "Which HTML tag is used for the largest heading?",
        a: "<heading>",
        b: "<h6>",
        c: "<h1>",
        d: "<head>",
        correct: "c"
    },
    {
        que: "Which attribute is used to provide alternative text for an image?",
        a: "title",
        b: "src",
        c: "alt",
        d: "href",
        correct: "c"
    },
    {
        que: "Which HTML element is used to create a line break?",
        a: "<lb>",
        b: "<break>",
        c: "<br>",
        d: "<hr>",
        correct: "c"
    },
    {
        que: "Which tag is used to create an unordered list?",
        a: "<ol>",
        b: "<ul>",
        c: "<li>",
        d: "<list>",
        correct: "b"
    },
    {
        que: "Which HTML tag is used to define a table row?",
        a: "<td>",
        b: "<th>",
        c: "<tr>",
        d: "<table>",
        correct: "c"
    },
    {
        que: "Which tag is used to create a checkbox?",
        a: "<check>",
        b: "<input type='checkbox'>",
        c: "<checkbox>",
        d: "<box>",
        correct: "b"
    },
    {
        que: "Which HTML tag is used to define the document title?",
        a: "<meta>",
        b: "<title>",
        c: "<head>",
        d: "<header>",
        correct: "b"
    }

]

let index=0  ; 
let quebox = document.querySelector(".quebox");
let options = document.querySelectorAll(".option");
let option1 = document.querySelector("#opt1");
let option2 = document.querySelector("#opt2");
let option3 = document.querySelector("#opt3");
let option4 = document.querySelector("#opt4");
let submit  = document.querySelector(".btn");


let total=3;
let plus=0;
let minus=0;


const loadfunction = () => {
    let data = questions[index];
    quebox.textContent = `${index+1})${data.que}`;
    option1.textContent = data.a;
    option2.textContent = data.b;
    option3.textContent = data.c;
    option4.textContent = data.d;
    console.log(data); 

}
let getans = () => {
    options.forEach(input => {

        if(input.checked ){
            checkedans = input.value;
        }


        
    });
    return checkedans;
}


let checkcorrect =() => {
    let ans =getans();
    if(ans===questions[index].correct){
        plus++;
    }else{
        minus++;
    }
    index++;
    options.forEach(opt => opt.checked = false);
    if(index<questions.length){
        loadfunction();
    }
    else{
        alert(`Quiz Finished \nCorrect: ${plus}\nWrong: ${minus}`);
    }
    
    return;
}
submit.addEventListener("click", checkcorrect);

loadfunction();
