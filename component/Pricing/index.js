// Imports
import{CallAction} from "../Call to Action/index.js"

const templateFile = await fetch("component/Pricing/template.html");
const template = await templateFile.text();

let Pricing = {
    actionHTML: ""
};

Pricing.addAction = function(data, css="") {
    Pricing.actionHTML = CallAction.format(data, `pricing__action ${css}`);
};

Pricing.format = function(data, css=""){
    let html = template;

    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{title}}", data.title);
    html = html.replace("{{desc}}", data.desc);
    html = html.replace("{{action}}", Pricing.actionHTML); 
    return html;
}


Pricing.render = function( where, data, css="" ){
    // sélection de la div 'content' où insérer la recette donnée par le paramètre where
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette where
    element.innerHTML += Pricing.format(data, css);
}

export {Pricing};