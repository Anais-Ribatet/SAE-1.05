// Imports
const templateFile = await fetch("component/Contacts/template.html");
const template = await templateFile.text();

const templateFile2 = await fetch("component/Contacts/templateLi.html");
const templateLi = await templateFile2.text();

let Contacts = {};

Contacts.formatOneContact = function (subtitle, contact) {
    let li = templateLi;
    li = li.replace("{{subtitle}}", subtitle);
    li = li.replace("{{contact}}", contact);
    return li;
}

Contacts.format = function(data, css=""){
    let html = template;

    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{title}}", data.title);

    let liste = "";
    for (let inf of data.infos){
        let tpl_formate = Contacts.formatOneContact(inf.subtitle, inf.contact);
        liste += tpl_formate;
    }
    html = html.replace("{{infos}}", liste);    
    return html;
}


Contacts.render = function( where, data, css="" ){
    // sélection de la div 'content' où insérer la recette donnée par le paramètre where
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette where
    element.innerHTML += Contacts.format(data, css);
}


export {Contacts};