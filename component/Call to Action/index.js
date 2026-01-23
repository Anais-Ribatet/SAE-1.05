// Imports
const templateFile = await fetch("component/Call to Action/template.html");
const template = await templateFile.text();

let CallAction = {};

CallAction.format = function(data, css=""){
    let html = template;
    
    html = html.replace("{{cssClass}}", css);
    
    html = html.replace("{{action}}", data.action);
    html = html.replace("{{fleche}}", data.fleche);
    html = html.replace("{{link}}", data.link);
    return html;
};

CallAction.render = function( where, data, css="" ){
    let element = document.querySelector(where);
    element.innerHTML += CallAction.format(data, css);
};

export {CallAction};