
const Pet = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Luna"),
    React.createElement("h2", {}, "Luigi"),
    React.createElement("h2", {}, "Mina"),
  ]);
}

const Pet2 = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Mario"),
    React.createElement("h2", {}, "Luigi"),
    React.createElement("h2", {}, "Mina"),
  ]);
}


const Pet3 = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Dino"),
    React.createElement("h2", {}, "Rattle"),
    React.createElement("h2", {}, "Limo"),
  ]);
}
const App = () => {
  return React.createElement(
    "div", 
    {},
    [
      React.createElement("h1", { }, "Adopt Me!"),
      React.createElement(Pet),
      React.createElement(Pet2),
      React.createElement(Pet3),
    ]
  );
}
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
    