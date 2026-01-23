// Imports
const templateFile = await fetch("component/Testimonies/template.html");
const template = await templateFile.text();

let Testimonies = {};

Testimonies.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{profil}}", data.profil);
    html = html.replace("{{name}}", data.name);
    html = html.replace("{{date}}", data.date);
    html = html.replace("{{note}}", data.note);
    html = html.replace("{{avis}}", data.avis);

    html = html.replace("{{form}}", Testimonies.formHTML);
    return html;
};

Testimonies.render = function( where, data, css="" ){
    // sélection de la div de classe '.Testimonies' où insérer la recette donnée par le paramètre r
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette r
    element.innerHTML += Testimonies.format(data, css);
};


export {Testimonies};