let length, breadth;
document.getElementById("b1").onclick = function() {
    length = document.getElementById("length").value;
    breadth = document.getElementById("breadth").value;
    if (length <= 0 || breadth <= 0) {
        alert("Please enter valid dimensions greater than 0.");
    } else {
        let area = length * breadth;
        document.getElementById("p1").innerHTML = "The area of the rectangle is: " + area;
    }
}