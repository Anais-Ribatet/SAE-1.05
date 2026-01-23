// Imports
import{CallAction} from "../Call to Action/index.js"

const templateFile = await fetch("component/Ecommerce/template.html");
const template = await templateFile.text();

const templateLiFile = await fetch("component/Ecommerce/templateLi.html");
const template1 = await templateLiFile.text();

let Ecommerce = {
    actionHTML: ""
}; 

Ecommerce.addAction = function(data, css="") {
    Ecommerce.actionHTML = CallAction.format(data, `${css}`);
};

Ecommerce.formatOneColor = function (img, alt) {
    let li = template1;
    li = li.replace("{{img}}", img);
    li = li.replace("{{alt}}", alt);
    return li;
}

Ecommerce.format = function(data, css=""){
    let html = template;

    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{img}}", data.img);
    html = html.replace("{{title}}", data.title);
    html = html.replace("{{desc}}", data.desc);

    let liste = "";
    for (let c of data.colors){
        let tpl_formate = Ecommerce.formatOneColor(c.img, c.alt);
        liste += tpl_formate;
    }
    html = html.replace("{{colors}}", liste);

    html = html.replace("{{price}}", data.price);
    html = html.replace("{{action}}", Ecommerce.actionHTML);    
    return html;
}


Ecommerce.render = function( where, data, css="" ){
    // sélection de la div 'content' où insérer la recette donnée par le paramètre where
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette where
    element.innerHTML += Ecommerce.format(data, css);
}


export {Ecommerce};