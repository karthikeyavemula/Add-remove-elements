var container=document.querySelector('#container')
var btn=document.querySelector('#btn')
var c=1
btn.addEventListener('click',()=>{
    let btnele=document.createElement('button')
    btnele.innerHTML="button"+c
    c+=1
    btnele.addEventListener('click',()=>{
        btnele.remove()
    })
    container.appendChild(btnele)
})