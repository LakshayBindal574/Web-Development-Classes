// create a h1 element using js
function createElement(tag, attributes, children) {
    const element = document.createElement(tag);
    element.textContent = children;
    for (const key in attributes) {
        if(key == "style"){
            Object.assign(element.style, attributes.style)
        }
        else element[key] = attributes[key];
    }
    return element;
}
// const element1 = document.createElement('h1');
// element1.textContent = " hello coders"
// element1.className = "element";
// element1.id = "first"
// element1.style.fontSize="30px"
// const element2 = document.createElement('h1');
// element2.textContent = "hello world"
// element2.className = "element";
// element2.id = "first"
// element2.style.fontSize="30px"
// element2.style.color = "orange"
// const root = document.getElementById('root');
const React = {
    createElement: function (tag, attributes, children) {
    const element = document.createElement(tag);
    element.textContent = children;
    for (const key in attributes) {
        if(key == "style"){
            Object.assign(element.style, attributes.style)
        }
        else element[key] = attributes[key];
    }
    return element;
}
}
const ReactDOM = {
    render: function(child, parent) {
        parent.append(child);
    }
};

const root = document.getElementById("root");

const element1 = createElement("h1", {
    className: "element",
    id: "first",
    style: {
        fontSize: "30px",
        color: "aliceblue",
        backgroundColor: "orange"
    }
}, "hello coders");

const element2 = createElement("p", {
    className: "element",
    id: "second",
    style: {
        fontSize: "50px"
    }
}, "Hello world");

ReactDOM.render(element1, root);
ReactDOM.render(element2, root);