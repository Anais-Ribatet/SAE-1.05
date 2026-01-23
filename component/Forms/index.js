// Imports
import{CallAction} from "../Call to Action/index.js"

const templateFile = await fetch("component/Forms/template.html");
const template = await templateFile.text();

const templateFile2 = await fetch("component/Forms/templateLi.html");
const templateLi = await templateFile2.text();

let Forms = {
    actionHTML: ""
};

Forms.addAction = function(data, css="") {
    Forms.actionHTML = CallAction.format(data, `form__action ${css}`);
};

Forms.formatOneForm = function (name, mail, note, desc) {
    let li = templateLi;
    li = li.replace("{{name}}", name);
    li = li.replace("{{mail}}", mail);
    li = li.replace("{{note}}", note);
    li = li.replace("{{desc}}", desc);
    return li;
}

Forms.format = function(data, css=""){
    let html = template;

    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{title}}", data.title);

    let liste = "";
    for (let inf of data.infos){
        let tpl_formate = Forms.formatOneForm(inf.name, inf.mail, inf.note, inf.desc);
        liste += tpl_formate;
    }
    html = html.replace("{{infos}}", liste); 
    
    html = html.replace("{{action}}", Forms.actionHTML); 
    return html;
}


Forms.render = function( where, data, css="" ){
    // sélection de la div 'content' où insérer la recette donnée par le paramètre where
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette where
    element.innerHTML += Forms.format(data, css);
}

export {Forms};