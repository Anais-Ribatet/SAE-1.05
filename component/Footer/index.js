// Imports
import{Navigation} from "../Nav/index.js";
import{Contacts} from "../Contacts/index.js";
import{Forms} from "../Forms/index.js";

const templateFile = await fetch("component/Footer/template.html");
const template = await templateFile.text();

const templateFile2 = await fetch("component/Footer/templateMedia.html");
const templateMedia = await templateFile2.text();

let Footer = {
    navHTML: "",
    contactsHTML: "",
    formHTML: ""
};

Footer.addNav = function(data, css="") {
    Footer.navHTML = Navigation.format(data, `footer__nav ${css}`);
};

Footer.addContacts = function(data, css="") {
    Footer.contactsHTML = Contacts.format(data, `footer__contacts ${css}`);
};

Footer.addForm = function(data, css="") {
    Footer.formHTML = Forms.format(data, `footer__form ${css}`);
};

Footer.formatOneReseau = function (media, link) {
    let li = templateMedia;
    li = li.replace("{{media}}", media);
    li = li.replace("{{link}}", link);
    return li;
}

Footer.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);
    
    html = html.replace("{{nav}}", Footer.navHTML);
    html = html.replace("{{desc}}", data.desc);
    html = html.replace("{{mention}}", data.mention);
    html = html.replace("{{contacts}}", Footer.contactsHTML);    
    html = html.replace("{{form}}", Footer.formHTML);    

    let liste = "";
    for (let r of data.reseaux){
        let tpl_formate = Footer.formatOneReseau(r.media, r.link);
        liste += tpl_formate;
    }
    
    html = html.replace("{{reseaux}}", liste);
    
    return html;
};

Footer.render = function( where, data, css="" ){
    // sélection de la div de classe '.content' où insérer la recette donnée par le paramètre r
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette r
    element.innerHTML += Footer.format(data, css);
};


export {Footer};