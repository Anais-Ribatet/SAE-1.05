// Imports
const templateFile = await fetch("component/Team/template.html");
const template = await templateFile.text();

let Team = {
    featuresHTML: "",
    teamHTML: ""
}; 

Team.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);
    
    html = html.replace("{{image}}", data.image);
    html = html.replace("{{name}}", data.name);
    html = html.replace("{{job}}", data.job);
    html = html.replace("{{desc}}", data.desc);
    return html;
};

Team.render = function( where, data, css="" ){
    // sélection de la div de classe '.Team' où insérer la recette donnée par le paramètre r
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette r
    element.innerHTML += Team.format(data, css);
};


export {Team};