const input = document.getElemenrById("input")

function reverseString(str){
    return str.split("").reverse().join()
}

function check(){
     const value = input.value;
    const reverse = revrseString(value)

    if (value===reverse){
        alert("palindrome")
    }
    else{
        alert("Not today!")
    }
}