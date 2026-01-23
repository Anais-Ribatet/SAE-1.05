// Imports
const templateFile = await fetch("component/Content/template.html");
const template = await templateFile.text();

let Content = {};

Content.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);
    
    html = html.replace("{{image}}", data.image);
    html = html.replace("{{title}}", data.title);
    html = html.replace("{{desc}}", data.desc);
    return html;
};

Content.render = function( where, data, css="" ){
    // sélection de la div de classe '.content' où insérer la recette donnée par le paramètre r
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette r
    element.innerHTML += Content.format(data, css);
};


export {Content};