const templateFile = await fetch("component/Nav/template.html");
const template = await templateFile.text();

const templateFile2 = await fetch("component/Nav/templateLi.html");
const templateLi = await templateFile2.text();

let Navigation = {}; 

Navigation.formatOneMenu = function (name, link) {
    let li = templateLi;
    li = li.replace("{{name}}", name);
    li = li.replace("{{link}}", link);
    return li;
}

Navigation.format = function(data, css=""){
    let html = template;

    html = html.replace("{{cssClass}}", css);

    html = html.replace("{{logo}}", data.logo);

    let liste = "";
    for (let m of data.menu){
        let tpl_formate = Navigation.formatOneMenu(m.name, m.link);
        liste += tpl_formate;
    }

    html = html.replace("{{menuItems}}", liste);    
    return html;
}


Navigation.render = function( where, data, css="" ){
    // sélection de la div 'content' où insérer la recette donnée par le paramètre where
    let element = document.querySelector(where);
    // modification du contenu HTML de l'élément div avec le template formatée de la recette where
    element.innerHTML += Navigation.format(data, css);
}


export {Navigation};