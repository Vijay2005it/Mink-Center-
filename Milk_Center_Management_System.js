const farmer_btn = document.querySelector("#add_btn_farmer")
const collection_btn = document.querySelector("#add_btn_collection")

farmer_btn.addEventListener("click" , () =>{
    const Name = document.querySelector("#farmer_name").value
    const village = document.querySelector("#village").value
    if (Name && village)
    {
        const result = document.querySelector("#add_farmer_table").innerHTML += `<tr><td>${Name}</td><td>${village}</td></tr>`
        const value = document.querySelector("#select").innerHTML += `<option>${Name}</option>`
        document.querySelector("#farmer_name").value=""
        document.querySelector("#village").value=""
    }
    else
    {
        alert("Please Fill All Field are Requried")
    }

})
collection_btn.addEventListener("click" , () =>{
    const select = document.querySelector("#select").value
    const Milk = document.querySelector("#item").value
    const fat = document.querySelector("#fat").value
    const time = new Date()
    if (Milk && fat)
    {
        document.querySelector("#collection_rec").innerHTML += `<tr><td>${select}</td><td>${Milk}</td><td>${fat}</td><td>${time}</td></tr>`
        document.querySelector("#select").value="Select Framer Name"
        document.querySelector("#item").value=""
        document.querySelector("#fat").value=""
    }
    else
    {
        alert("Please Fill All Field are Requried")
    }

})
