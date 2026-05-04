// html : class

//Create a new table

//https://chatgpt.com/share/69f647b4-ec7c-83ea-abfd-a5cdf36b830b
const classes=[
{name:"Yoga",trainer:"Sara",day:"Tuesday",time:"14:00",duration:"2 hours",level:"Advanced"},
{name:"CrossFit",trainer:"Karim",day:"Monday",time:"13:00",duration:"3 hours",level:"Beginner"},
{name:"Football",trainer:"Oussama",day:"Tuesday",time:"18:30",duration:"2 hours",level:"Intermediate"},
{name:"Basketball",trainer:"Oussama",day:"Saturday",time:"10:00",duration:"2 hours",level:"Advanced"},
{name:"Football",trainer:"Naser Mohamed",day:"Thursday",time:"12:30",duration:"2 hours",level:"Intermediate"}
];
//https://chatgpt.com/share/69f647b4-ec7c-83ea-abfd-a5cdf36b830b
const buildTable = data =>{
    let table = document.getElementById("tableBody");
    table.innerHTML = ""; //معى السطر : خذ المحتو المجود داخل هادا الوسم في اش تي ام ال و قم بحدف محتواه
    for( let i=0 ; i<data.length ; i++ ){
        let row = `
            <tr>
                <td>${data[i].name}</td>
                <td>${data[i].trainer}</td>
                <td>${data[i].day}</td>
                <td>${data[i].duration}</td>
                <td>${data[i].time}</td>
                <td>${data[i].level}</td>
            </tr>
            `;
        table.innerHTML += row; //معنى السطر : خذ المحتوى الموجود داخل وسم في اش تي ام ال، وأضف له شيء جديد بدون حذف القديم
    }
}
buildTable(classes);

//Filter
let filter = false ;
function filterAll() {
    //Give me the value of input with Lower Letters(miniscule):
    let value = document.getElementById("input").value.toLowerCase();
    let table = document.getElementById("tableBody");
    let rows = table.getElementsByTagName("tr");
    if (value === "") {
        for (let i = 0; i < rows.length; i++) {
            rows[i].style.display = "";
        }return
    }
    for (let i = 0; i < rows.length; i++) {
        let rowText = rows[i].innerText.toLowerCase();//innerText : mean read The Text in the row and transmit to Lower Letters
        if (rowText.includes(value)) { //includes: it is a function check if the ""Word"" is in the value ,Then it returns true or false
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

//Sorting
let sortDirection = true ; // true = ترتيب تصاعدي  or false = ترتيب تنازلي
function sort(column){
    sortDirection = !sortDirection;//to change the direction
    let sortedArray = classes.sort((a,b) => {
        //sortedArray is and array of sorted columns , sort() is a function that sort the columns
        let columnA = a[column];
        let columnB = b[column];

        if(column==="time" /*Name of column*/){
            columnA = columnA.replace(":","");
            columnB = columnB.replace(":","");
            columnA = Number(columnA);
            columnB = Number(columnB);
        }
        if(column==="duration"){
            columnA = parseInt(columnA);
            columnB = parseInt(columnB);
        }
        if(typeof columnA === "string"){
            columnA = columnA.toLowerCase();
            columnB = columnB.toLowerCase();
        }

        if (columnA<columnB) return sortDirection ? -1 : 1 ;
        if (columnA>columnB) return sortDirection ? 1 : -1 ;
        return 0
    });
    buildTable(sortedArray);
}

document.getElementById("input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        filterAll();
    }
});