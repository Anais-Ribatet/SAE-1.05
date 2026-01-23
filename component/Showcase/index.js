// Imports
import{CallAction} from "../Call to Action/index.js"

const templateFile = await fetch("component/Showcase/template.html");
const template = await templateFile.text();


let Showcase = {
    actionHTML: ""
};

Showcase.addAction = function(data, css="") {
    Showcase.actionHTML = CallAction.format(data, `showcase__action ${css}`);
};

Showcase.format = function(data, css=""){
    let html = template;

    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{image}}", data.image);
    html = html.replace("{{title}}", data.title);
    html = html.replace("{{desc}}", data.desc);
    html = html.replace("{{action}}", Showcase.actionHTML);
    return html;
}


Showcase.render = function( where, data, css="" ){
    // sélection de la div 'content' où insérer la recette donnée par le paramètre where
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette where
    element.innerHTML += Showcase.format(data, css);
}


export {Showcase};