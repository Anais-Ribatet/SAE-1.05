// Imports
import{CallAction} from "../Call to Action/index.js"

const templateFile = await fetch("component/Features/template.html");
const template = await templateFile.text();

let Features = {
    actionHTML: ""
};

Features.addAction = function(data, css="") {
    Features.actionHTML = CallAction.format(data, `${css}`);
};

Features.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);
    
    html = html.replace("{{image}}", data.image);
    html = html.replace("{{title}}", data.title);
    html = html.replace("{{desc}}", data.desc);
    html = html.replace("{{action}}", Features.actionHTML);
    return html;
};

Features.render = function( where, data, css="" ){
    // sélection de la div de classe '.Features' où insérer la recette donnée par le paramètre r
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette r
    element.innerHTML += Features.format(data, css);
};


export {Features};