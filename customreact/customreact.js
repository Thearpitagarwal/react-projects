function customRender(reactElement, maincontainer){
    const element = document.createElement(reactElement.type)

    element.innerHTML = reactElement.children

    // element.setAttribute('href',reactElement.props.href)
    // element.setAttribute('target',reactElement.props.target)

    

    for (const prop in reactElement.props) {
        if (prop == 'children') continue
        element.setAttribute(prop,reactElement.props[prop])
    }

    maincontainer.appendChild(element)
}





const reactElement = {
    type:'a',
    props:{
        href:"https://google.com",
        target:'_blank'
    },
    children: 'Click me '
}

const container = document.querySelector("#root")

customRender(reactElement, container)