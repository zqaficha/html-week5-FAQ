// const btn1 = document.getElementById('btn-1')
// const text1 =document.getElementById('text-1')
// const arrow1 =document.getElementById('arrow-1')
// console.log(btn1)
// console.log(text1)

// btn1.addEventListener('click', () => {
//     // text1.style.display = "none"

//     btn1.classList.toggle('btn-opened')
//     text1.classList.toggle('text-opened')
//     arrow1.classList.toggle("flipped")
// })


        // btn.classList.toggle('btn-opened')
        // text.classList.toggle('text-opened')
        // arrow.classList.toggle("flipped")


const questions = [...document.querySelectorAll('.question')]

for(let i=0 ; i<questions.length; i++){

    const btn = questions[i].querySelector('button')
    const text = questions[i].querySelector('.question-content')
    const arrow = questions[i].querySelector('img')

    btn.addEventListener('click', () => {


        for(let j = 0; j < questions.length; j++){
            if(questions[i] !== questions[j]){
                questions[j].classList.remove("opened")
            }
        }

        questions[i].classList.toggle("opened")
    })
}