
// let name=()=>{
//     document.getElementById('demo').innerHTML="jii";
// }
// name()

// s="yokesh"
// b=s.length
// let f=""
// function name2(){
//     console.log("hi");
    
// }
// function func(a){
//     for(let i=s.length-1;i>-1;i--){

//         f=f+s[i];
        
//     }
//     console.log(f);
//     a();

// let  jii=document.getElementsByTagName('p');
// console.log(jii[0])
// let b=document.getElementById('id1');
// console.log(b);
// let  c=document.getElementsByClassName('cls1');
// console.log(c[0]);
// function name1(){
//     let name=document.querySelector('name');
// console.log(name);
// }

// let d=document.querySelector('h4');
// console.log(d.innerHTML);
// let e=document.querySelectorAll('h5');
// console.log(e[0]);
// let f=document.querySelector('#hi');
// console.log(f.innerHTML);

// let g=document.createElement('h1');
// g.innerText='hi iam createelement';
// console.log(g);
// document.body.append(g)

// function tri(){
//     let inpu=document.querySelector('input')
// let add=document.createElement('li')
// add.innerText= inpu.value
// let ool=document.querySelector('ol')
// ool.append(add)
// }

// function rep(){
// document.getElementsByClassName('re')[0].innerText='jiii';
// }





// arr=[1,2,3,45,7]
// arr.push(5)
// arr.shift()
// arr.unshift("hi")
// console.log(arr);
    


// func(name2);

// let dem=document.getElementById('demo');
// dem.addEventListener('mouseover',()=>{
//     dem.innerText="addeventt"
// })

// dem.addEventListener('mouseout',()=>{
//     dem.innerText="mouseout"
// })
// dem.addEventListener('click',()=>{
//     dem.innerText='red color';
// })

function jo(){
let put=document.querySelectorAll('input');
let oll=document.querySelector('table');
let tr=document.createElement('tr');

let l='';
console.log(put.length);

for (let i=0;i<put.length;i++){
    // console.log(put[i].value);
    // l=l+put[i].value+' ';
    let lii=document.createElement('td');
    lii.innerText=put[i].value;
    tr.append(lii);
}
oll.append(tr);

put.forEach((inp=>{
    inp.value  ='';
}))
}

