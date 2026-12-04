document.querySelector('form').onsubmit = function (event) {
    event.preventDefault();
    console.log(event);

    let form = event.target;

    console.log(form['name'].value);
    console.log(form['like'].value);
    console.log(form['science'].value);
    console.log(form['agree'].checked);

    if(!form['agree'].checked) {
        document.querySelector('label[for=agree]').style.color = "red";
        document.querySelector('label[for=agree]').style.fontWeight = "bold";
    }
    else {
        document.querySelector('label[for=agree]').style.color = null;
        document.querySelector('label[for=agree]').style.color = null;

        let message = form['name'].value;
        if(form['science'].value == "natural") message += " цікавиться природничими науками та ";
        else if(form['science'].value == "social") message += " цікавиться суспільними науками та ";
        else if(form['science'].value == "exact") message += " цікавиться точними науками та ";
        else message += " просто ";

        message += ' обожнює ';
        
        if(form['like'].value == "pancakes") message += " млинці!";
        else if(form['like'].value == "waffles") message += " вафлі!";

        let newBlock = document.createElement('p');
        newBlock.innerText = message;
        document.querySelector('body').appendChild(newBlock);

    }
};
