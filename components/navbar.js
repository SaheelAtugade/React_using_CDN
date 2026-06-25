function navbar(){
    return React.createElement('nav',null,
        React.createElement('div',{className: 'navLeft'},
            React.createElement('h2',{id: 'logo'},"LOGO"),
            React.createElement('ul',null,
                React.createElement('li',null,'About me'),
                React.createElement('li',null,'Portfolio'),
                React.createElement('li',null,'Services'),
                React.createElement('li',null,'Blog')
            )
        ),
        React.createElement('a',{className: 'arrowBtn',href:'#'},'Book a call')
    )
}
export default navbar;