   /*
   <div id="parent">
        <div id="child">
            <h1>Hello World from h1</h1>
            <h2>Hello World from h2</h2>
        </div>
        <div id="child2">
            <h1>Hello World from h1</h1>
            <h2>Hello World from h2</h2>
        </div>
    </div>
   



   */
    
    const parent = React.createElement("div", {"id":"parent"}, [
        React.createElement("div", {"id":"child"}, [
            React.createElement("h1", {}, "I am an h1 tag"),
            React.createElement("h2", {}, "I am an h2"),
        ]),
        React.createElement("div", {"id":"child2"}, [
            React.createElement("h3", {}, "I am an h3 tag"),
            React.createElement("h4", {}, "I am an h4"),
        ]),
    ]);

    const root = ReactDOM.createRoot(document.getElementById("header"));
    root.render(parent);
    
    
    // const heading = React.createElement(
    //     "h1",
    //     {"id":"heading"},
    //     "Hello World from React!");
    // console.log(heading);
    // const root = ReactDOM.createRoot(document.getElementById("root"));
    // root.render(heading);