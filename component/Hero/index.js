// Imports
import{Navigation} from "../Nav/index.js";
import{CallAction} from "../Call to Action/index.js"

const templateFile = await fetch("component/Hero/template.html");
const template = await templateFile.text();

let Hero = {
    navHTML: "",
    actionHTML: ""
};

Hero.addNav = function(data, css="") {
    Hero.navHTML = Navigation.format(data, `hero__nav ${css}`);  //"hero__nav " + css
};

Hero.addAction = function(data, css="") {
    Hero.actionHTML = CallAction.format(data, `${css}`);
};

Hero.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);
    
    html = html.replace("{{nav}}", Hero.navHTML);

    html = html.replace("{{subtitle}}", data.subtitle);
    html = html.replace("{{title}}", data.title);
    html = html.replace("{{desc}}", data.desc);
    
    html = html.replace("{{action}}", Hero.actionHTML)
    return html;
};

Hero.render = function( where, data, css="" ){
    // sélection de la div de classe '.content' où insérer la recette donnée par le paramètre r
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette r
    element.innerHTML += Hero.format(data, css);
};


export {Hero};