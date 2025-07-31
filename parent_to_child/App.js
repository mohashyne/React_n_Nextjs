
const Pet = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("h2", {}, props.animal),
    React.createElement("h2", {}, props.breed),
  ]);
}

const App = () => {
  return React.createElement(
    "div", 
    {},
    [
      React.createElement("h1", { }, "Adopt Me!"),
      React.createElement(Pet, {
        animal: "Sheep",
        name: "Ram",
        breed: "Asian Ram"
      }),
      React.createElement(Pet, {
        animal: "Cat",
        name: "Lulu",
        breed: "Caty"
      }),
      React.createElement(Pet, {
        animal: "Dog",
        name: "Lino",
        breed: "Latin"
      })
    ]
  );
}
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
    