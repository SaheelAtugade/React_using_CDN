


function hero(){
    return React.createElement('div',{className: 'hero'},
    React.createElement('div',{className: 'content'},
        React.createElement('div',{className: "top"},
        React.createElement('div',{className:"stat"},
            React.createElement('h1',null,'+200'),
            React.createElement('h6',null,'+project completed')
        ),
        React.createElement('div',{className:"stat"},
            React.createElement('h1',null,'+50'),
            React.createElement('h6',null,'+project completed')
        )
    ),
    React.createElement('div',{className: 'heading'},
        React.createElement('h1',null,'Hello'),
        React.createElement('p',null," - It's D.nova a design wizerd")
    ),
    ),
     React.createElement('a',{className: 'arrowBtn',href:'#'},'Scroll down ↓'),
     React.createElement('img',{src: './assets/images/main.png'})
    )
}

export default hero;