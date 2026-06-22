   import React from "react";
   import ReactDOM from "react-dom/client";
   
   const elem = () => <span>This is span tag </span>;
   const Heading = () => (
      <h1 className="text1"> Namaste React Functional Component🚀</h1>
   );
   //React Functional Component
   const HeadingComponent = () => (
      <div id="container">
         {elem()}<Heading></Heading>
         <Heading />
         {Heading() }
         <h1 className="text1">Namaste React Functional Component</h1></div>
   );
   const HeadingComponent2 = () => <h1 className="text1">Namaste React Functional Component 2</h1>;
   const root = ReactDOM.createRoot(document.getElementById("root"));
   root.render(<HeadingComponent />);

   // const parent = React.createElement(
   //    "div", { id: "parent" }, [
   //       React.createElement("div", { id: "child1" }, [
   //          React.createElement("h1", {}, "I am h1 tag"),
   //          React.createElement("h2", {}, "I am h2 tag") 
   //    ]),
   //       React.createElement("div", { id: "child2" }, [
   //          React.createElement("h1", {}, "I am h1 tag"),
   //          React.createElement("h2", {}, "I am h2 tag")
   //    ])
   // ]);
   // const root = ReactDOM.createRoot(document.getElementById("root"));
   // root.render(parent);